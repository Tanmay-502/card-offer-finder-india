# Security baseline

- Never store full card number/PAN, CVV/CVC, expiry, OTP, PIN, card image, bank login or UPI PIN.
- Store only selected card-product IDs for user preferences.
- Only public Supabase URL and publishable key may be browser-side.
- Service-role key is privileged; use only in trusted local/server scripts, never client bundles.
- Enable RLS on every exposed table.
- Public offer reads require active status, verified_at and current validity.
- Client offer writes are forbidden; trusted import writes as draft.
- Require source_url and verified_at for every canonical offer.
- No scraping behind logins, bypassing controls or automating Amazon, Flipkart, BookMyShow or District.
- Pasted URLs are untrusted and display-only; do not fetch them server-side.
- Rotate any leaked secret immediately.
- Do not put personal data or credentials in issues, logs, screenshots or test fixtures.
