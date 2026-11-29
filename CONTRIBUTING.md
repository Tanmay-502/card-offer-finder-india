# Contributing

Public visibility during development does not grant a reuse license; see LICENSE.

1. Read README.md and docs/SECURITY.md.
2. Open an issue before substantial work.
3. Keep pull requests focused and add tests for business rules.
4. Run npm run lint, npm run type-check, npm test and npm run build.
5. Never commit secrets, personal financial data or fabricated offers.

Engineering rules:
- TypeScript strict mode.
- Money is integer paise; percentage discounts use basis points.
- Keep offer ranking deterministic and unit-tested.
- Supabase service-role usage is server/local-only.
- Never store PAN/card number, CVV, expiry, OTP, PIN or bank credentials.
- No scraping behind logins or merchant-app automation.
- Offer additions require a public source URL, verification timestamp, validity and human review.

V1 is an offer finder. Payments, KYC, matching, rewards, commissions and money movement are out of scope.
