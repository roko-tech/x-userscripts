# X Quran Font: agent instructions

The repository [AGENTS.md](../AGENTS.md) applies here. This file adds what is specific to X Quran Font.

## Verification

Run the repository commands from the root (see [AGENTS.md](../AGENTS.md)). `node --test x-quran-font/tests/x-quran-font.test.cjs` runs only this script's tests.

The Node tests run the script in a sandbox. They do not prove rendering, X's real DOM, X's CSP or the userscript manager. Any change to the script needs the manual live check in [docs/testing.md](docs/testing.md), logged in to x.com, with its result recorded there. Report commands run, results, and untested surfaces.

Facts that are easy to get wrong:

- Brave hides user-installed fonts from x.com, and X's logged-in CSP blocks font URLs, `data:` and `blob:` included. Fonts must be registered with `FontFace` from bytes (ADR-0002). A logged-out `curl` of x.com shows a laxer CSP; do not trust it.
- Some editing tools turn backslash-u escapes into raw characters when writing files. Keep the regexes in `x-quran-font.user.js` as ASCII escapes, and check after editing that the file is ASCII-only.
- Bump `@version` with every change to the script.

## Code Review Rules

- Flag any network access, new `@grant`, storage, change to `@updateURL`/`@downloadURL`, or new `@match` site. The script runs inside a logged-in x.com session and must not send or store anything (see [docs/security/threat-model.md](docs/security/threat-model.md)).
- Every push to `main` reaches all installed copies through auto-update. Flag a script change without an `@version` bump, and anything on `main` that is not ready to ship.
- Flag any font loaded through a URL (`@font-face`, `url(`, `blob:`). X's CSP blocks it; use `FontFace` from bytes.
- Flag detection changes that would restyle ordinary Arabic posts, or anything that writes to post content beyond the `data-quran-font` attribute.
- Flag work done per mutation instead of per animation frame. X mutates the DOM constantly.
