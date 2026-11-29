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

## Labels and milestones

Labels: frontend, backend, data, design, growth, legal, security.
Milestones: Week 1-2 (Foundation and offer finder), Week 3-4 (Data operations and controlled pilot).

## Create labels

```bash
for label in frontend backend data design growth legal security; do
  gh label create "$label" --color 1D76DB --description "CardScout $label work" 2>/dev/null || true
done
```

## Create milestones

```bash
gh api repos/:owner/:repo/milestones -f title="Week 1-2" -f description="Foundation and offer finder"
gh api repos/:owner/:repo/milestones -f title="Week 3-4" -f description="Data operations and controlled pilot"
```

## Ready-to-paste issue commands

Run these from the cloned repository after creating the labels and milestones. The milestone numbers are normally 1 and 2 for a fresh repository; verify with `gh api repos/:owner/:repo/milestones`.

```bash
gh issue create --title "Configure Supabase and Google OAuth" --label backend --milestone "Week 1-2" --body "Create a development Supabase project, configure Google OAuth and verify the local callback."
gh issue create --title "Review initial schema and RLS" --label security --milestone "Week 1-2" --body "Test public reads, offer write denial and user_cards ownership using separate test users."
gh issue create --title "Catalogue real banks and card variants" --label data --milestone "Week 1-2" --body "Add only human-reviewed bank/card variants. Keep placeholders excluded from public reads."
gh issue create --title "Build responsive card and platform picker" --label frontend --milestone "Week 1-2" --body "Finish Android-first card selection, platform selection, order amount and ticket count."
gh issue create --title "Build ranked offer result cards" --label frontend --milestone "Week 1-2" --body "Display savings, cap, minimum order, ticket minimum, monthly limit, validity, source and verified_at."
gh issue create --title "Build CSV preview and strict validation" --label data --milestone "Week 3-4" --body "Reject missing source_url or verified_at; preview parsed rows and validation errors before import."
gh issue create --title "Implement trusted draft CSV import" --label security --milestone "Week 3-4" --body "Use service-role key only in trusted local/server process; imports create draft rows and support dry-run."
gh issue create --title "Add offer review and activation workflow" --label backend --milestone "Week 3-4" --body "Require a human review before any imported offer becomes active and publicly readable."
gh issue create --title "Run small usability pilot" --label growth --milestone "Week 3-4" --body "Collect task-completion and offer-mismatch feedback without collecting sensitive card data."
gh issue create --title "Review public offer terms and disclaimers" --label legal --milestone "Week 1-2" --body "Review the informational-only scope, issuer/merchant terms and user-facing accuracy disclaimers."
```
