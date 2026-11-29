import { describe, expect, it } from "vitest";
import { rankOffers, type OfferInput } from "../lib/offers/rank-offers";
const now = new Date("2026-11-29T12:00:00.000Z");
const base: OfferInput = {
  id: "offer-1", card_product_id: "card-1", discount_type: "percentage", discount_value: 1000,
  cap_paise: 50000, min_order_paise: 100000, min_tickets: 0, monthly_limit: 2,
  valid_from: "2026-01-01T00:00:00.000Z", valid_to: "2026-12-31T23:59:59.000Z",
  source_url: "https://issuer.example/terms", verified_at: "2026-11-20T00:00:00.000Z", status: "active",
};
describe("rankOffers", () => {
  it("calculates percentage saving and applies cap", () => expect(rankOffers([base], { orderPaise: 1000000, now })[0].effectiveSavingPaise).toBe(50000));
  it("rejects orders below minimum", () => expect(rankOffers([base], { orderPaise: 99999, now })).toHaveLength(0));
  it("calculates flat discount without exceeding order amount", () => {
    const flat = { ...base, discount_type: "flat" as const, discount_value: 200000, cap_paise: null, min_order_paise: 0 };
    expect(rankOffers([flat], { orderPaise: 100000, now })[0].effectiveSavingPaise).toBe(100000);
  });
  it("rejects expired, future, inactive and source-less offers", () => {
    const invalid = [
      { ...base, valid_to: "2026-11-01T00:00:00.000Z" }, { ...base, valid_from: "2027-01-01T00:00:00.000Z" },
      { ...base, status: "draft" }, { ...base, source_url: "" },
      { ...base, verified_at: "2026-12-01T00:00:00.000Z" },
    ];
    expect(rankOffers(invalid, { orderPaise: 200000, now })).toHaveLength(0);
  });
  it("enforces ticket minimum", () => {
    const ticket = { ...base, min_tickets: 2 };
    expect(rankOffers([ticket], { orderPaise: 200000, tickets: 1, now })).toHaveLength(0);
    expect(rankOffers([ticket], { orderPaise: 200000, tickets: 2, now })).toHaveLength(1);
  });
  it("sorts by saving then verification recency", () => {
    const offers = [
      { ...base, id: "older", discount_value: 500, verified_at: "2026-11-01T00:00:00.000Z" },
      { ...base, id: "newer", discount_value: 500, verified_at: "2026-11-25T00:00:00.000Z" },
    ];
    expect(rankOffers(offers, { orderPaise: 100000, now }).map((x) => x.id)).toEqual(["newer", "older"]);
  });
});
