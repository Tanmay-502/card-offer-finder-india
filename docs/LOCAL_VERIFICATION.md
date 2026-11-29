# Local verification — Windows PowerShell

This repository targets Node.js 22.x and npm 10.x. The root `.nvmrc` contains `22`; package manifests declare Node 22 and npm 10 as the supported major versions.

## 1. Check your workstation

Open **Windows PowerShell**:

```powershell
node --version
npm --version
git --version
```

Expected major versions:
- Node: `v22.x.x`
- npm: `10.x.x`

If you use nvm-windows, install and activate Node 22:

```powershell
nvm install 22
nvm use 22
node --version
npm --version
```

If you do not use nvm-windows, install the Node.js 22 LTS Windows installer from https://nodejs.org/en/download and reopen PowerShell.

## 2. Clone the repository

```powershell
New-Item -ItemType Directory -Force "$HOME\source" | Out-Null
Set-Location "$HOME\source"
git clone https://github.com/Tanmay-502/card-offer-finder-india.git
Set-Location .\card-offer-finder-india
```

## 3. Install dependencies

```powershell
npm install
```

The first successful install will create a root `package-lock.json`. It is not committed yet because the lockfile could not be generated in the authoring environment (npm registry DNS/network timed out).

After install completes, commit the generated lockfile:

```powershell
git status --short
git add package-lock.json
git commit -m "build: add npm lockfile"
git push origin main
```

Do not run `npm ci` until that lockfile exists in the repository. CI deliberately uses `npm install` and disables dependency caching until the lockfile is committed.

## 4. Run the verification commands

Run these in order from the repository root:

```powershell
npm run lint
npm run type-check
npm test
npm run build
```

To start the app after these checks:

```powershell
npm run dev
```

Then open http://localhost:3000.

## 5. Environment file for Supabase

For Google sign-in testing, follow `docs/SUPABASE_GOOGLE_OAUTH.md`. The local file is:

```powershell
Copy-Item .env.example apps/web/.env.local
notepad apps/web/.env.local
```

Only enter the Project URL and publishable key for the normal browser app. Do not put the service-role key in browser code or paste credentials into chat. The local environment file is ignored by Git.

## 6. Report failures

When a command fails, copy:
- the exact command you ran,
- the complete error text from the first error line to the end,
- `node --version` and `npm --version`.

Before sharing logs, remove access tokens, passwords, email addresses and private URLs. Never share .env.local or secret values.

## 7. Confirm GitHub Actions

1. Open the repository on GitHub.
2. Select the **Actions** tab.
3. Open **CardScout CI** in the workflow list.
4. Check the most recent run for the `main` branch. The run has two jobs: **Gitleaks secret scan** and **Lint, type-check, test and build**.
5. Open each job and confirm every step is green.

The workflow also supports a manual run: open **Actions → CardScout CI → Run workflow**, choose branch `main`, then select **Run workflow**.

You can trigger it with GitHub CLI:

```powershell
gh workflow run ci.yml --repo Tanmay-502/card-offer-finder-india --ref main
gh run list --repo Tanmay-502/card-offer-finder-india --workflow ci.yml --limit 10
```

If no workflow appears or no run starts:

1. Open **Settings → Actions → General**.
2. Under **Actions permissions**, choose **Allow all actions and reusable workflows** (or explicitly allow `actions/checkout`, `actions/setup-node` and `gitleaks/gitleaks-action`).
3. Save the setting.
4. Return to **Actions**. If the workflow has a disabled-workflow banner, select **Enable workflow**.
5. Run **CardScout CI → Run workflow** manually.

GitHub Actions is normally enabled by default, but repository settings can disable it or restrict allowed actions. See GitHub's [repository Actions settings guide](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository).

The earlier empty commit-status response was not conclusive: GitHub commit status contexts are not the same as Actions check runs. The connected status lookup did not provide a complete view of push-triggered workflow runs. Use the Actions tab or the CLI commands above as the source of truth.
