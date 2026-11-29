import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { rankOffers, type OfferInput } from "@/lib/offers/rank-offers";
export const dynamic = "force-dynamic";
type SearchParams = Promise<{ platform?: string; card?: string | string[]; amount?: string; tickets?: string }>;

export default async function ResultsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const platform = params.platform ?? "";
  const cards = Array.isArray(params.card) ? params.card : params.card ? [params.card] : [];
  const orderPaise = Math.round(Number(params.amount ?? 0) * 100);
  const tickets = Math.max(0, Math.floor(Number(params.tickets ?? 0)));
  let ranked: ReturnType<typeof rankOffers> = [];
  let error = "";

  if (!platform || cards.length === 0 || !Number.isSafeInteger(orderPaise) || orderPaise <= 0) {
    error = "Select at least one card and enter a positive order amount.";
  } else {
    try {
      const supabase = await createClient();
      const { data: platformRow } = await supabase.from("platforms").select("id,name").eq("slug", platform).eq("is_active", true).maybeSingle();
      if (!platformRow) error = "This platform is not currently available.";
      else {
        const { data, error: queryError } = await supabase.from("offers")
          .select("id,platform_id,card_product_id,discount_type,discount_value,cap_paise,min_order_paise,min_tickets,monthly_limit,valid_from,valid_to,source_url,verified_at,status,card_products(name,banks(name))")
          .eq("platform_id", platformRow.id).in("card_product_id", cards).eq("status", "active");
        if (queryError) throw queryError;
        ranked = rankOffers((data ?? []) as unknown as OfferInput[], { orderPaise, tickets, now: new Date() });
      }
    } catch {
      error = "Could not load offers. Check Supabase configuration and try again.";
    }
  }

  return <main className="mx-auto min-h-screen max-w-4xl px-4 py-8 sm:px-6">
    <Link href="/" className="text-sm font-semibold text-blue-900">← Back to CardScout</Link>
    <h1 className="mt-6 text-3xl font-black">Your best card offers</h1>
    <p className="mt-2 text-sm text-slate-600">Ranked by estimated saving after minimum conditions and cap.</p>
    {error && <p role="alert" className="mt-6 rounded-xl bg-amber-50 p-4 text-amber-900">{error}</p>}
    {!error && ranked.length === 0 && <p className="mt-6 rounded-xl border border-slate-200 bg-white p-5 text-slate-700">No matching verified offers were found for these inputs.</p>}
    <div className="mt-6 space-y-4">{ranked.map((offer) => <article key={offer.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><h2 className="text-lg font-bold">{offer.cardName ?? "Selected card"}</h2><p className="text-sm text-slate-500">{offer.bankName ?? "Bank"} · {offer.discountLabel}</p></div>
        <div className="text-right"><p className="text-2xl font-black text-emerald-700">₹{(offer.effectiveSavingPaise / 100).toFixed(2)}</p><p className="text-xs text-slate-500">estimated saving</p></div>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
        <div><dt className="text-slate-500">Cap</dt><dd className="font-semibold">{offer.capPaise ? `₹${(offer.capPaise / 100).toFixed(2)}` : "Not stated"}</dd></div>
        <div><dt className="text-slate-500">Minimum order</dt><dd className="font-semibold">₹{(offer.minOrderPaise / 100).toFixed(2)}</dd></div>
        <div><dt className="text-slate-500">Minimum tickets</dt><dd className="font-semibold">{offer.minTickets || "No minimum"}</dd></div>
        <div><dt className="text-slate-500">Monthly limit</dt><dd className="font-semibold">{offer.monthlyLimit ?? "Not stated"}</dd></div>
      </dl>
      <p className="mt-4 text-xs text-slate-600">Valid: {new Date(offer.validFrom).toLocaleDateString("en-IN")} – {offer.validTo ? new Date(offer.validTo).toLocaleDateString("en-IN") : "No end date stated"}</p>
      <p className="mt-1 text-xs text-slate-600">Last verified: {new Date(offer.verifiedAt).toLocaleString("en-IN")}</p>
      <a href={offer.sourceUrl} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-semibold text-blue-900 underline">View source terms ↗</a>
    </article>)}</div>
    <p className="mt-10 text-xs text-slate-500">Estimates are not a guarantee of eligibility. Monthly usage, issuer rules and payment method can affect the final benefit. Confirm with the source at checkout.</p>
  </main>;
}
