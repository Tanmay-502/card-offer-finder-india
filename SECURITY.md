# Security policy

## Reporting
Do not publish exploit details or secrets in a public issue. Use GitHub private vulnerability reporting if enabled or contact the repository owner privately. Do not test against real bank or merchant accounts.

## Data rules
Never collect/store full card number/PAN, CVV/CVC, expiry, OTP, PIN, card image, bank login or UPI PIN. User card preferences contain only bank and card-product variant IDs.

## Secrets
Only NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY may be browser-visible. SUPABASE_SERVICE_ROLE_KEY is privileged and must stay in a trusted server/local process. Never commit .env.local or tokens. Rotate any exposed credential immediately.

## Offer integrity
Every offer row requires source_url and verified_at. Public reads require active status and current validity. Do not invent offer data. The service role bypasses RLS and must be tightly restricted.

## External sites
No authenticated scraping, bot-control bypass or automation of Amazon, Flipkart, BookMyShow or District apps/sites. Pasted URLs are untrusted and display-only; do not fetch them server-side.

## Incidents
Disable the affected path, rotate credentials, assess access/logs, patch and add a regression test, and obtain appropriate security/legal advice. Do not include payment credentials or personal card data in incident records.
