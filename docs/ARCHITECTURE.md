# Architecture

## V1
One Git repository, one Next.js App Router app and one Supabase Postgres/Auth project. Avoid microservices, Kubernetes, queues or extra infrastructure until needed.

```text
Mobile / desktop browser -> Next.js App Router (apps/web)
  -> Supabase Auth (Google OAuth)
  -> Supabase Data API with publishable key + RLS
  -> pure TypeScript offer-ranking module
Trusted local CSV importer -> Supabase service role (never browser)
```

## Data model
- banks: reference catalogue; placeholder flag.
- card_products: bank-specific variants; placeholder flag.
- platforms: Amazon, Flipkart, BookMyShow, District.
- offers: discount type/value, cap, minimum order, ticket minimum, monthly limit, validity, source and verification timestamp.
- user_cards: Auth user ID + card product ID only.

Money amounts are integer paise. Percentage discount_value uses basis points (1000 = 10%); flat discount_value uses paise.

## Authorization
RLS enabled on all tables. Public roles read only real catalogue entries and active verified offers within validity. Users manage only rows where auth.uid() = user_id. Client roles cannot write offers. Trusted imports insert drafts using service role; this key bypasses RLS and must stay private.

## PWA and caching
Manifest + service-worker shell. The service worker does not cache API results or offer details, so it cannot serve stale offers as current. Authenticated pages must not be shared-cached across users.

## Later marketplace direction — not V1
Any future cardholder-assisted marketplace changes legal, payment, consumer protection, fraud, tax, dispute and operational risk. Obtain qualified Indian legal/compliance review before design or implementation. If cleared, separately model identity checks, consent, licensed payment-provider flows, refunds/disputes, audit trails and abuse limits. Never store raw payment credentials. Do not bolt this onto V1 prematurely.
