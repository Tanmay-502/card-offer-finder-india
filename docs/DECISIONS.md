# Architecture decision records

## ADR-001 — One Next.js app
Status: Accepted. One monorepo and one web application reduce maintenance for a solo student founder.

## ADR-002 — Supabase
Status: Accepted. Use managed Postgres, Auth and RLS. Free projects can pause after inactivity and Free has no automatic backups; export data and test restore.

## ADR-003 — Card variant only
Status: Accepted and non-negotiable. Save bank/card product ID only; never request card number, CVV, expiry, OTP or PIN.

## ADR-004 — Verified offer provenance
Status: Accepted. source_url and verified_at are mandatory. Public read requires active status and current validity. Missing provenance fails closed.

## ADR-005 — No merchant automation
Status: Accepted. V1 uses human-reviewed public sources and does not scrape behind login or automate merchant apps.

## ADR-006 — Privileged offer writes
Status: Accepted. Client roles cannot write offers; trusted service-role imports create drafts.

## ADR-007 — Marketplace deferred
Status: Accepted. Payments, KYC, matching, rewards and money movement are out of scope until legal/compliance review.
