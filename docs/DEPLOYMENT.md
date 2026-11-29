# Deployment notes

## Local
Use Node.js 22+, npm and Supabase CLI. Run npm install, configure apps/web/.env.local, apply migrations, then npm run dev.

## Hosting
Cloudflare Workers with OpenNext is the documented direction; validate Next.js feature support and free quotas before production. Check provider commercial-use terms. Vercel Hobby is a personal/non-commercial tier, not the default for startup production.

## Secrets
Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in app environment variables. Never set service role as NEXT_PUBLIC_. Add service role only to a restricted trusted importer/admin runtime if needed.

## Supabase operations
Free projects may pause after inactivity and have no automatic backups. Schedule manual exports and test restore. Separate staging and production once real users or important data exist.

## Release checklist
- CI passes.
- OAuth redirect allow-list is production-only.
- RLS and access policies reviewed.
- No secrets or personal data in source/build artifacts/logs.
- Only verified, current offers are active.
- Sources support exact terms displayed.
- Offline states do not imply offers remain current.
