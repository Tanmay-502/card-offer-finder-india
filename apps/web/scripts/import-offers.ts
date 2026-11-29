import dotenv from "dotenv";
import { readFile } from "node:fs/promises";
import { parse } from "csv-parse/sync";
import { createClient } from "@supabase/supabase-js";

dotenv.config({ path: ".env.local" });

type CsvRow = Record<string, string>;
const file = process.argv[2];
const apply = process.argv.includes("--apply");
if (!file) throw new Error("Usage: npm run offers:import -- data/offers.csv [--apply]");
const csv = await readFile(file, "utf8");
const rows = parse(csv, { columns: true, skip_empty_lines: true, trim: true }) as CsvRow[];
if (!rows.length) throw new Error("CSV contains no offer rows.");

const errors: string[] = [];
const required = ["platform_slug", "card_product_id", "discount_type", "discount_value", "valid_from", "source_url", "verified_at"];
rows.forEach((row, i) => {
  const line = i + 2;
  for (const field of required) if (!row[field]) errors.push(`line ${line}: ${field} is required`);
  try {
    const url = new URL(row.source_url);
    if (!["https:", "http:"].includes(url.protocol)) errors.push(`line ${line}: source_url must be http(s)`);
  } catch { errors.push(`line ${line}: source_url must be a valid URL`); }
  if (!Number.isFinite(Date.parse(row.verified_at ?? ""))) errors.push(`line ${line}: verified_at must be a valid timestamp`);
  if (!Number.isFinite(Date.parse(row.valid_from ?? ""))) errors.push(`line ${line}: valid_from must be a valid timestamp`);
  if (row.valid_to && !Number.isFinite(Date.parse(row.valid_to))) errors.push(`line ${line}: valid_to must be a valid timestamp`);
  if (!["percentage", "flat", "cashback_percentage", "cashback_flat"].includes(row.discount_type)) errors.push(`line ${line}: invalid discount_type`);
  if (!Number.isSafeInteger(Number(row.discount_value)) || Number(row.discount_value) <= 0) errors.push(`line ${line}: discount_value must be a positive integer`);
  for (const field of ["cap_paise", "min_order_paise", "min_tickets", "monthly_limit"]) {
    if (row[field] && (!Number.isSafeInteger(Number(row[field])) || Number(row[field]) < 0)) errors.push(`line ${line}: ${field} must be a non-negative integer`);
  }
  if (row.status && row.status !== "draft") errors.push(`line ${line}: imports must start as draft`);
});
if (errors.length) throw new Error(errors.join("\n"));

if (!apply) {
  console.log(`Dry run passed for ${rows.length} row(s). No database write performed. Use --apply to insert drafts.`);
  process.exit(0);
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !serviceKey) throw new Error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in apps/web/.env.local before --apply.");
const supabase = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

const slugs = [...new Set(rows.map((row) => row.platform_slug))];
const { data: platforms, error: platformError } = await supabase.from("platforms").select("id,slug").in("slug", slugs);
if (platformError) throw platformError;
const platformIds = new Map((platforms ?? []).map((platform) => [platform.slug, platform.id]));
const missing = slugs.filter((slug) => !platformIds.has(slug));
if (missing.length) throw new Error(`Unknown platform_slug(s): ${missing.join(", ")}`);

const cardIds = [...new Set(rows.map((row) => row.card_product_id))];
const { data: cards, error: cardError } = await supabase.from("card_products").select("id").in("id", cardIds);
if (cardError) throw cardError;
const knownCards = new Set((cards ?? []).map((card) => card.id));
const unknownCards = cardIds.filter((id) => !knownCards.has(id));
if (unknownCards.length) throw new Error(`Unknown card_product_id(s): ${unknownCards.join(", ")}`);

const payload = rows.map((row) => ({
  platform_id: platformIds.get(row.platform_slug)!,
  card_product_id: row.card_product_id,
  discount_type: row.discount_type,
  discount_value: Number(row.discount_value),
  cap_paise: row.cap_paise ? Number(row.cap_paise) : null,
  min_order_paise: row.min_order_paise ? Number(row.min_order_paise) : 0,
  min_tickets: row.min_tickets ? Number(row.min_tickets) : 0,
  monthly_limit: row.monthly_limit ? Number(row.monthly_limit) : null,
  valid_from: row.valid_from,
  valid_to: row.valid_to || null,
  source_url: row.source_url,
  verified_at: row.verified_at,
  status: "draft",
}));
const { error: insertError } = await supabase.from("offers").insert(payload);
if (insertError) throw insertError;
console.log(`Inserted ${payload.length} draft offer(s). They are not publicly visible until separately reviewed and activated.`);
