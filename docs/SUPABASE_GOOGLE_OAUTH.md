# Supabase and Google OAuth setup

This guide configures the hosted development project. Never put database passwords, Google client secrets or Supabase secret keys in Git or chat.

## 1. Create a free Supabase project

1. Sign in at https://supabase.com/dashboard.
2. Create an organization if you do not already have one.
3. Select **New project**.
4. Choose the Free plan.
5. Name it `cardscout-dev`.
6. Choose the nearest region available to your users (Mumbai/India if offered).
7. Generate a strong database password. Store it in your password manager; do not commit it.
8. Wait for the project to finish provisioning.

Supabase Free currently allows two free projects across organizations where you are an Owner or Administrator. Free projects can be paused after a week of low activity and the Free plan does not provide downloadable database backups. Export important data through an appropriate method and test recovery; do not treat the free project as a production reliability guarantee.

## 2. Get only the browser-safe Supabase values

In the Supabase project dashboard:

1. Open **Project Settings → API** (the API Keys page may be labelled **API Keys** in the current dashboard).
2. Copy the **Project URL**.
3. Copy the **Publishable key** (the newer key begins with `sb_publishable_`; the older `anon` key is also a public client key).

The Project URL and publishable key are intended to be used in the browser. They are not database passwords.

Do not copy the `service_role` key or newer `sb_secret_` key into client-side code. CardScout's browser app does not need it. The service-role key bypasses Row Level Security and is reserved for a later, explicitly trusted server/local operation.

## 3. Create Google OAuth credentials

1. Open https://console.cloud.google.com/ and create/select a Google Cloud project.
2. Open **Google Auth Platform** and configure the app's Branding and Audience. For an external app in Testing mode, add your own Google account as a test user.
3. Open **Clients → Create client → Web application**.
4. Give the client a name such as `CardScout Web`.
5. Under **Authorized JavaScript origins**, add:
   - `http://localhost:3000`
   - `https://YOUR_PRODUCTION_DOMAIN` (add when your production domain exists)
6. In Supabase, open **Authentication → Sign In / Providers → Google** and copy the exact **Callback URL** shown there. For a standard hosted Supabase project it looks like:
   - `https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback`
7. Add that exact Supabase callback URL under Google's **Authorized redirect URIs**. This is the Google-to-Supabase callback. Do not enter the app's `/auth/callback` URL here.
8. Create the OAuth client and copy its **Client ID** and **Client secret**.
9. Return to Supabase **Authentication → Sign In / Providers → Google**, enable Google, and enter the Google Client ID and Client secret. Save.

The Google Client ID is an identifier. The Google Client secret is a secret: keep it in the Supabase provider settings, never in frontend source, Git, a public issue or chat.

## 4. Configure Supabase app redirect URLs

In Supabase open **Authentication → URL Configuration**:

- Set **Site URL** to `http://localhost:3000` during local development.
- Add these exact entries to **Redirect URLs**:
  - `http://localhost:3000/auth/callback`
  - `https://YOUR_PRODUCTION_DOMAIN/auth/callback` once the production domain is known.

The URL passed as `redirectTo` by the CardScout web app must match this allow-list. When deploying, set Site URL to the production app origin and keep the localhost callback only if you still need local development.

The Google Authorized redirect URI remains the Supabase Auth callback from step 3. The Supabase Redirect URLs are where Supabase sends the user back to CardScout after authentication.

## 5. Create the local environment file (PowerShell)

From the repository root:

```powershell
Copy-Item .env.example apps/web/.env.local
notepad apps/web/.env.local
```

Set the values:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_YOUR_PUBLIC_KEY
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Replace the placeholders locally. Do not paste the values into chat or commit `apps/web/.env.local`. The file is ignored by Git.

**Do not add `SUPABASE_SERVICE_ROLE_KEY` at this stage.** The app's browser and server-side user sessions use the publishable key plus Supabase Auth cookies. The service-role key is not required to browse or sign in.

## 6. Install the Supabase CLI and apply migration 0001

The following uses npx, so you do not need a global CLI installation. Run from repository root in PowerShell:

```powershell
npx --yes supabase --version
npx --yes supabase login
npx --yes supabase link --project-ref YOUR_PROJECT_REF
npx --yes supabase db push --dry-run --remote
```

Check the dry-run output carefully. For a brand-new development project only, apply the migration and placeholder catalogue seed:

```powershell
npx --yes supabase db push --include-seed --remote
```

This applies pending migrations and the configured seed SQL. It does not add real offer data. The bank and card seed entries are deliberately labelled PLACEHOLDER and hidden from public reads.

Do not run `db reset --remote` on a database you want to keep; it is destructive. Do not use `--include-seed` for production. The Supabase CLI prompts before modifying a hosted database; read the target and migration list before confirming.

## 7. Run CardScout locally

```powershell
npm install
npm run lint
npm run type-check
npm test
npm run build
npm run dev
```

Open http://localhost:3000 and test Google sign-in. Confirm the browser returns to `/auth/callback` and a session is created.

## Key classification

| Value | Classification | Where it belongs |
|---|---|---|
| Supabase Project URL | Public | `NEXT_PUBLIC_SUPABASE_URL` |
| Supabase publishable / legacy anon key | Public | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` |
| Supabase `service_role` / `sb_secret_` key | Secret, privileged | Not needed for this setup; later trusted server/local only |
| Database password | Secret | Password manager / terminal prompt only |
| Google OAuth Client ID | Identifier | Supabase Google provider configuration |
| Google OAuth Client secret | Secret | Supabase Google provider configuration |
| `apps/web/.env.local` | Local environment file | Never commit |

## Free plan caveats

Supabase Free can pause projects after a low-activity week and does not include downloadable database backups. Plan recovery and manual exports before keeping important data there. Re-check quotas and pricing before a public pilot.
