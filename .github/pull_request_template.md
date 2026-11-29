## Summary
Describe the user problem and change.

## Scope
- [ ] Offer-finder V1 only
- [ ] No payments, KYC, matching, rewards or money movement
- [ ] No merchant login scraping or app automation

## Verification
- [ ] npm run lint
- [ ] npm run type-check
- [ ] npm test
- [ ] npm run build

## Data and security
- [ ] No PAN/card number, CVV, expiry, OTP, PIN or bank credentials
- [ ] No secrets or personal data committed
- [ ] RLS checked for database changes
- [ ] Every offer has source_url and verified_at
- [ ] Imported offers remain draft until reviewed
