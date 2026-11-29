# CardScout (working name)

**Find the best verified bank-card offer before you pay.**

CardScout is an India-focused, mobile-first offer finder for shopping and ticketing platforms. Users select the bank and variant of cards they own, choose a supported platform, enter transaction details, and compare current, source-backed offers.

> **V1 is an offer-finder only.** No payments, KYC, cardholder matching, purchase-on-behalf flows, rewards, commissions or money movement.

## V1 scope

- Platforms: Amazon, Flipkart, BookMyShow and District.
- Save card selections by bank + card product variant only.
- Show discount type, amount, cap, minimum order, minimum tickets, monthly limit, validity, source URL and last-verified time.
- Rank offers by estimated saving after minimum conditions and cap.
- Mobile-first web application with PWA manifest and offline shell.
- Google sign-in through Supabase Auth; users can browse public offers without saving cards.

## Safety rules

- Never collect or store full card numbers/PAN, CVV/CVC, expiry, OTP, PIN, card images or bank credentials.
- Never scrape behind logins, bypass access controls or automate Amazon, Flipkart, BookMyShow or District apps/sites.
- Never commit secrets. Only public Supabase URL + publishable key may be browser-visible. The service-role key is server/local-import only.
- Every canonical offer requires source_url and verified_at. Public reads require active status and current validity.
- No invented offer data. Seed catalog entries are clearly marked PLACEHOLDER and excluded from public reads.
- Money is integer paise. Percentage discount_value is basis points (1000 = 10%); flat discount_value is paise.

## Repository layout

- apps/web — Next.js App Router application
- supabase/migrations — database schema and RLS
- supabase/seed — platforms and placeholder catalogue
- data — CSV template and validation
- docs — product, architecture, security, decisions, local verification, Supabase/OAuth setup and backlog
- .github — CI, PR and issue templates

## Requirements and local development

Node.js 22.x and npm 10.x are the supported baseline. The repository pins the Node major in `.nvmrc` and declares supported runtime ranges in `package.json`.

```bash
npm install
# First install generates the root package-lock.json; commit it after resolving dependencies.
cp .env.example apps/web/.env.local
# Fill in your own Supabase project URL and publishable key.
npm run dev
```

Open http://localhost:3000. Never put secrets in source control.

For local CSV validation:

```bash
npm run validate:offers -- data/offers.template.csv
```

Local CSV files other than `data/offers.template.csv` are ignored by Git. Do not add real offer datasets to the repository; canonical offer records belong in Supabase. Any temporary local CSV must stay untracked and outside source control.

Trusted local imports only (service role stays in your shell, never the browser):

```bash
npm run offers:import --workspace apps/web -- data/offers.csv
npm run offers:import --workspace apps/web -- data/offers.csv --apply
```

Imported offers start as draft and are not publicly visible until separately reviewed and activated.

See [Local verification](docs/LOCAL_VERIFICATION.md) for exact Windows PowerShell clone/install/lint/type-check/test/build commands and [Supabase + Google OAuth setup](docs/SUPABASE_GOOGLE_OAUTH.md) for provider redirect URLs and local environment configuration.

## Database setup

```bash
npx --yes supabase login
npx --yes supabase link --project-ref YOUR_PROJECT_REF
npx --yes supabase db push --dry-run --remote
npx --yes supabase db push --include-seed --remote
```

The seed command is for a fresh development project only. Never use seed data as a shortcut on a production database. Review migrations before applying them to any database containing important data.

## CI

Pull requests run Gitleaks, lint, TypeScript type-check, unit tests and production build using GitHub Actions. CI currently uses `npm install` because this repository does not yet have a committed `package-lock.json`. After a successful local `npm install`, commit the generated root lockfile; then CI can switch to `npm ci` and dependency caching.

## Free-tier notes

Supabase Free projects can pause after a period of low activity and Free does not include automatic backups. Export important data manually and test restoration. Check current [Supabase pricing](https://supabase.com/pricing) and [project pausing](https://supabase.com/docs/guides/platform/free-project-pausing).

Cloudflare Workers with the OpenNext adapter is the documented hosting direction; review its current quotas and Next.js compatibility before production. Vercel Hobby is intended for personal, non-commercial use, so do not assume it is suitable for commercial startup hosting.

## Roadmap

1. Foundation: schema, PWA, card selection, offer results and CI.
2. Offer operations: verified-source review, CSV preview, safe draft import and admin activation.
3. Pilot: limited real offer dataset, freshness checks and user feedback.
4. Scale only when needed; no microservices, Kubernetes or queues in the MVP.
5. Marketplace is a separate future direction only after qualified Indian legal/compliance review. It is not part of V1.

## Accuracy disclaimer

CardScout is an informational comparison tool, not a bank, issuer or payment intermediary. Eligibility can depend on card variant, issuer, merchant, payment rail, account status, transaction category and campaign terms. Users must read the source terms and confirm the final amount at checkout.

## License

All rights reserved. See LICENSE. This project is proprietary; public visibility during development does not grant reuse rights.
