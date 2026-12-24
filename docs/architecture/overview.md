# Architecture overview

- Status: Current
- Owner: @rokogan
- Last reviewed: 2026-12-21

## Context

```mermaid
flowchart LR
  user[Owner in a browser] --> manager[Userscript manager]
  manager -->|runs on x.com| scripts[Userscripts]
  scripts <-->|DOM, fetch| x[x.com and api.x.com]
  manager -->|install and update checks| raw[raw.githubusercontent.com<br/>this repository's main]
  manager -->|patched copies' update checks| gf[update.greasyfork.org]
  manager -->|font, at install| jsd[cdn.jsdelivr.net]
  manager -->|gm-compat, at install| unpkg[unpkg.com]
```

Each script is one `.user.js` file that a userscript manager runs on x.com. There is no server, no build and no shared code between scripts.

## Contents

| Folder | Script | Runs | Grants | Stores |
| --- | --- | --- | --- | --- |
| [x-hide-quote-posts](../../x-hide-quote-posts/README.md) | X: Hide Quote Posts | `document-start` | none | Its toggles and a list of seen post IDs in x.com's `localStorage` |
| [x-quran-font](../../x-quran-font/docs/architecture/overview.md) | X Quran Font | `document-start` | `GM_getResourceURL` | Nothing |
| [x-photo-grid](../../x-photo-grid/docs/architecture/overview.md) | X Photo Grid | `document-start` | none | Nothing |
| [twitter-direct](../../twitter-direct/README.md) | Twitter Direct (patched) | `document-start` | `unsafeWindow` | Nothing |
| [twitter-media-downloader](../../twitter-media-downloader/README.md) | Twitter Media Downloader (patched) | document end | `GM_download`, `GM_getValue`, `GM_setValue`, `GM_registerMenuCommand` | Its settings and download history in the manager |
| [x-video-quality](../../x-video-quality/README.md) | X Video Quality | `document-start`, page context | `unsafeWindow`, `GM_getValue`, `GM_setValue`, `GM_registerMenuCommand`, `GM_unregisterMenuCommand` | The chosen quality in the manager |
| [x-rtl-posts](../../x-rtl-posts/README.md) | X RTL Posts | `document-start` | none | Nothing |

The root holds what the scripts share: `package.json` (test dependencies only), CI, the repository validator (`scripts/`), [tests/userscripts.test.mjs](../../tests/userscripts.test.mjs) and these docs.

Dependency direction: scripts depend on nothing in the repository. Each folder's tests depend on its script, and on linkedom for DOM-based tests. The root test reads every script's metadata.

## Contracts

| Contract | Owner | If it breaks |
| --- | --- | --- |
| `raw.githubusercontent.com/roko-tech/x-userscripts/main/<folder>/<file>.user.js` for the owner's scripts with update links | This repository | Installed copies stop receiving updates. Checked by `tests/userscripts.test.mjs` |
| `@name` plus `@namespace` of every script | This repository, or upstream for patched copies | The manager installs a second copy instead of updating |
| Greasy Fork update links of the patched copies | Upstream authors | Upstream fixes no longer replace the patched copy |
| X's markup and API responses | X | Scripts silently stop working; each folder documents what it relies on |

Decisions: [ADR-0001](decisions/0001-default-to-a-modular-monolith.md) applies trivially (each script is one module); [ADR-0002](decisions/0002-one-repository-for-all-x-userscripts.md) explains the single repository. Script-level decisions live in each folder's `docs/architecture/decisions/`.
