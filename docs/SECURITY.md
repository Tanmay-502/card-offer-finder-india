# Security baseline

- Never store full card number/PAN, CVV/CVC, expiry, OTP, PIN, card image, bank login or UPI PIN.
- Store only selected card-product IDs for user preferences.
- Only public Supabase URL and publishable key may be browser-side.
- Service-role key is privileged; use only in trusted local/server scripts, never client bundles.
- Enable RLS on every exposed table.
- Public offer reads require active status, verified_at and current validity.
- Client offer writes are forbidden; trusted import writes as draft.
- Require source_url and verified_at for every canonical offer.
- No scraping behind logins, bypassing controls or automating Amazon, Flipkart, BookMyShow or District.
- Pasted URLs are untrusted and display-only; do not fetch them server-side.
- Rotate any leaked secret immediately.
- Do not put personal data or credentials in issues, logs, screenshots or test fixtures.


## GitHub repository protections (public repository)

Enable these settings in the repository as an owner:

1. Open **Settings → Code security and analysis**.
2. Enable **Secret scanning**.
3. Enable **Push protection**.
4. Enable **Dependabot alerts** and ensure the dependency graph is enabled.
5. The committed `.github/dependabot.yml` configures weekly npm workspace and GitHub Actions version updates.
6. The CI workflow runs Gitleaks on pushes and pull requests. Gitleaks does not replace GitHub's native secret scanning or push protection.

For a public repository, GitHub documents these security features as available without a paid private-repository Advanced Security licence. Availability may depend on repository/account settings. Review any secret-scanning alert promptly; rotate the credential first. Removing a secret in a later commit does not make a leaked credential safe.

GitHub UI path: repository home → **Settings** → **Code security and analysis** → **Secret scanning** → enable **Secret scanning** and **Push protection**. Also enable **Dependabot alerts** in the same area.
