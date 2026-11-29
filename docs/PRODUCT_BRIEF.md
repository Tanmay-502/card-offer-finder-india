# Product brief

CardScout helps people in India compare public bank-card promotions before shopping or booking tickets. The user question: “Which of my cards has the best verified offer for this transaction, and what are the conditions?”

## Initial users
- Shoppers comparing offers across Amazon and Flipkart.
- Movie/event bookers comparing BookMyShow and District promotions.
- People who need caps, minimum spend and monthly limits presented clearly.

## V1 flow
1. Browse without signing in or sign in with Google to save cards.
2. Select a card by bank and variant only.
3. Choose a supported platform.
4. Enter order amount and ticket count where relevant.
5. See only verified, active and currently valid offers ranked by estimated savings.
6. Review cap, minimum order, minimum tickets, monthly limit, validity, source and verification timestamp.
7. Confirm final eligibility at checkout.

## Requirements
- Never store payment credentials or full card data.
- Every offer has source_url and verified_at.
- Unverified, inactive, future or expired offers are not public.
- Ranking applies minimum conditions, cap and payable-amount bound.
- Cashback is labelled distinctly from instant discount.
- Monthly limit is shown as a condition; remaining quota is not claimed unless known.
- Mobile-first installable PWA and accessible controls.
- CI runs lint, type-check, tests and build.

## Non-goals
No payments, escrow, KYC, cardholder matching, purchases on behalf, rewards, commissions, banking connectivity, authenticated scraping or merchant app automation. No native Android app in this stage.

## Accuracy
Estimates are not guarantees. Eligibility may depend on issuer, card variant, merchant, payment rail, account status, category and campaign terms. Users must check source terms and confirm final benefit at checkout.
