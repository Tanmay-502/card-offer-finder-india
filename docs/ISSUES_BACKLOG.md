# Weeks 1–4 backlog

| Week | Issue | Area | Acceptance |
|---|---|---|---|
| 1 | Configure Supabase and Google OAuth | backend | Local OAuth callback works |
| 1 | Review schema and RLS | security | RLS tests cover public read and own-row access |
| 1 | Catalogue real bank/card variants | data | Reviewed records only; placeholders remain hidden |
| 1 | Build responsive card/platform picker | frontend | Android viewport usable |
| 2 | Build ranked results and offer details | frontend | Caps, minimums, source and date visible |
| 2 | Cover ranking edge cases | backend | Flat, percent, cap, minimums, validity tested |
| 2 | Add PWA/offline shell | design | Installable; no stale offer cache |
| 2 | Review disclaimers and terms | legal | Scope/accuracy reviewed |
| 3 | Build CSV preview and strict validation | data | Missing source_url/verified_at rejected |
| 3 | Implement trusted draft import | security | Service role local-only; dry-run available |
| 3 | Add review/activation workflow | backend | Imported row not public until approved |
| 3 | Conduct usability interviews | growth | Feedback collected without sensitive card data |
| 4 | Establish freshness review process | data | Verification date and expiry tracked |
| 4 | Run controlled source-backed pilot | growth | No invented offers; mismatch reporting |
| 4 | Audit secrets and RLS | security | No client offer writes or leaked keys |
| 4 | Review future marketplace concept | legal | Legal review before any implementation |

## Labels
frontend, backend, data, design, growth, legal, security.

## Milestones
- Week 1-2: Foundation and offer finder.
- Week 3-4: Data operations and controlled pilot.
