import { readFile } from "node:fs/promises";
import { parse } from "csv-parse/sync";

const file = process.argv[2];
if (!file) {
  console.error("Usage: npm run validate:offers -- data/offers.csv");
  process.exit(2);
}
const csv = await readFile(file, "utf8");
const rows = parse(csv, { columns: true, skip_empty_lines: true, trim: true }) as Record<string, string>[];
const errors: string[] = [];
rows.forEach((row, index) => {
  const line = index + 2;
  if (!row.source_url || !/^https?:\/\//i.test(row.source_url)) errors.push(`line ${line}: source_url must be a public http(s) URL`);
  if (!row.verified_at || !Number.isFinite(Date.parse(row.verified_at))) errors.push(`line ${line}: verified_at must be a valid timestamp`);
  if (!row.platform_slug) errors.push(`line ${line}: platform_slug is required`);
  if (!row.card_product_id) errors.push(`line ${line}: card_product_id is required`);
  if (!["percentage","flat","cashback_percentage","cashback_flat"].includes(row.discount_type)) errors.push(`line ${line}: invalid discount_type`);
  if (!Number.isInteger(Number(row.discount_value)) || Number(row.discount_value) <= 0) errors.push(`line ${line}: discount_value must be a positive integer`);
  if (!row.valid_from || !Number.isFinite(Date.parse(row.valid_from))) errors.push(`line ${line}: valid_from must be a valid timestamp`);
  if (row.status && row.status !== "draft") errors.push(`line ${line}: CSV imports must start as draft`);
});
if (rows.length === 0) errors.push("CSV contains no offer rows.");
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`Validated ${rows.length} offer row(s). No database changes were made.`);
