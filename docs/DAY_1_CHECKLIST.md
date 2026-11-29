# Day 1 checklist

1. Create a Supabase account and project. Save its project reference privately.
2. Supabase Project Settings -> API: copy Project URL and publishable key into apps/web/.env.local. Keep service-role key out of Git and browser.
3. Supabase Authentication -> Providers -> Google: enable Google; configure OAuth client in Google Cloud Console; add the Supabase callback URL shown in provider settings.
4. Supabase Auth URL Configuration: allow http://localhost:3000/auth/callback for local development.
5. Install Node.js 22+, Git and Supabase CLI.
6. From repository root: npm install.
7. Authenticate and link Supabase: npx --yes supabase login; npx --yes supabase link --project-ref YOUR_PROJECT_REF.
8. Preview the remote changes: npx --yes supabase db push --dry-run --remote.
9. On this fresh development project only, apply schema + placeholder seed rows: npx --yes supabase db push --include-seed --remote. Do not use --include-seed for production. PLACEHOLDER bank/card rows are intentionally hidden from public reads.
10. Run npm run dev and open http://localhost:3000.
11. Open a pull request to confirm CI.
12. Export a database backup manually and document restoration.

Never commit apps/web/.env.local. Never enter card credentials. Do not add offer rows without a public source and an actual verification timestamp.
