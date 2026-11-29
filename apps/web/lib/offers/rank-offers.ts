export type DiscountType = "percentage" | "flat" | "cashback_percentage" | "cashback_flat";
export interface OfferInput {
  id: string; card_product_id: string; discount_type: DiscountType; discount_value: number;
  cap_paise: number | null; min_order_paise: number; min_tickets: number; monthly_limit: number | null;
  valid_from: string; valid_to: string | null; source_url: string; verified_at: string; status: string;
  card_products?: { name?: string; banks?: { name?: string } | null } | null;
}
export interface RankContext { orderPaise: number; tickets?: number; now?: Date }
export interface RankedOffer {
  id: string; cardProductId: string; cardName: string | null; bankName: string | null;
  effectiveSavingPaise: number; capPaise: number | null; minOrderPaise: number; minTickets: number;
  monthlyLimit: number | null; validFrom: string; validTo: string | null; sourceUrl: string;
  verifiedAt: string; discountLabel: string;
}
function savingFor(offer: OfferInput, orderPaise: number): number {
  const percentage = offer.discount_type.endsWith("_percentage");
  const raw = percentage
    ? Number((BigInt(orderPaise) * BigInt(offer.discount_value)) / 10000n)
    : offer.discount_value;
  const capped = offer.cap_paise === null ? raw : Math.min(raw, offer.cap_paise);
  return Math.max(0, Math.min(orderPaise, capped));
}
export function rankOffers(offers: OfferInput[], context: RankContext): RankedOffer[] {
  const nowMs = (context.now ?? new Date()).getTime();
  if (!Number.isSafeInteger(context.orderPaise) || context.orderPaise <= 0) return [];
  return offers.filter((offer) => {
    const from = Date.parse(offer.valid_from);
    const to = offer.valid_to ? Date.parse(offer.valid_to) : Number.POSITIVE_INFINITY;
    const verified = Date.parse(offer.verified_at);
    return offer.status === "active" && Boolean(offer.source_url)
      && Number.isFinite(verified) && verified <= nowMs && Number.isFinite(from)
      && nowMs >= from && nowMs <= to && context.orderPaise >= offer.min_order_paise
      && (context.tickets ?? 0) >= offer.min_tickets;
  }).map((offer) => ({
    id: offer.id, cardProductId: offer.card_product_id,
    cardName: offer.card_products?.name ?? null, bankName: offer.card_products?.banks?.name ?? null,
    effectiveSavingPaise: savingFor(offer, context.orderPaise), capPaise: offer.cap_paise,
    minOrderPaise: offer.min_order_paise, minTickets: offer.min_tickets, monthlyLimit: offer.monthly_limit,
    validFrom: offer.valid_from, validTo: offer.valid_to, sourceUrl: offer.source_url,
    verifiedAt: offer.verified_at, discountLabel: offer.discount_type.replaceAll("_", " "),
  })).filter((offer) => offer.effectiveSavingPaise > 0)
    .sort((a, b) => b.effectiveSavingPaise - a.effectiveSavingPaise
      || Date.parse(b.verifiedAt) - Date.parse(a.verifiedAt) || a.id.localeCompare(b.id));
}
