# KasraDev customization notes

## Changes in this package

- Updated the GitHub identity used by the header star counter to `KasraDev404/KasraPortfolio`.
- The header counter continues to use the GitHub REST API `stargazers_count`; it is not a manually entered number and keeps the existing five-minute cache.
- Replaced the contact form's Resend email submission with a Telegram draft flow for `@KasraD3v`.
- The Telegram draft contains the visitor's name, email, and project description. The visitor must review and press Send in Telegram; the site does not send anything automatically.
- Added a fallback link if the browser blocks the Telegram tab.
- Rewrote `README.md` for KasraDev and this repository.
- Updated the résumé request page to use Telegram.
- Removed `public/Naresh_Khatri_Resume.pdf` because it was not Kasra's résumé and must not be presented as his.
- Updated the GitHub funding username to `KasraDev404`.

## Attribution

The project remains based on the original open-source 3D portfolio. Its original MIT `LICENSE` and copyright notice are retained, and the README credits the original author.

## Verification

- TypeScript/TSX syntax transpilation passed for all changed source files.
- Full ESLint, TypeScript typecheck, and Next.js production build were not run in this environment because project dependencies were not installed and the pinned pnpm package could not be fetched from the npm registry.

## Apply to GitHub

The connected GitHub integration allowed repository reads but rejected the file-write operation with HTTP 403. Therefore this ZIP contains the completed local changes but those changes have **not** been pushed to GitHub.

After extracting this package, review the changes and run:

```bash
git add .
git commit -m "Personalize portfolio for KasraDev"
git push origin main
```
