# Threat model

- Status: Current
- Owner: @rokogan
- Last reviewed: 2026-12-21

## Scope and security objectives

Covers the six userscripts, the way they are installed and updated, and this repository as their update channel. Each folder's own threat model, where present, covers its script in more depth: [X Quran Font](../../x-quran-font/docs/security/threat-model.md) and [X Photo Grid](../../x-photo-grid/docs/security/threat-model.md).

Properties that must hold:

- No script sends the user's data anywhere. Twitter Media Downloader only fetches media and post data from X on the user's request.
- Only reviewed code reaches installed copies.
- The repository holds no secrets or personal data.

## Assets

| Asset | Why it matters |
| --- | --- |
| The user's logged-in x.com session | Scripts run inside it and could act as the user |
| `main` of this repository | Every installed copy of the owner's scripts updates from it |
| Local settings (seen posts, download history) | Stay in the browser; reveal what the user viewed or saved |

## Trust boundaries

| Boundary | What crosses it |
| --- | --- |
| `main` to installed copies | New script versions, through `@updateURL`, at the manager's next check |
| Greasy Fork to the patched copies | Upstream's next release replaces the patched copy |
| unpkg.com to Twitter Direct | `gm-compat@1.1.0`, fetched once at install through `@require` |
| cdn.jsdelivr.net to X Quran Font | The font file, fetched once at install through `@resource` |
| x.com pages and API responses to the scripts | Markup and JSON the scripts read; X controls both |

## Threats and controls

| Threat | Control | Residual risk |
| --- | --- | --- |
| Tampered update: someone gains write access to `main` and ships code to every installed copy | Only the owner can write. Branch rules require a pull request and passing CI once imported ([github-governance.md](../github-governance.md)). Updates come over HTTPS. Users can untick **Allow update** | Medium: auto-update is standing trust in this repository |
| A malicious or broken upstream release replaces a patched copy | Same trust the user gave upstream by installing its script. The manager shows the update | Accepted |
| A compromised `gm-compat` on unpkg | Version pinned to 1.1.0 and fetched once at install, as upstream does. No integrity hash | Low |
| A script bug breaks X or acts on the wrong post | Tests per script, live checks before release, rollback by a higher version, disable in the manager | Low |
| X Video Quality reads every `XMLHttpRequest` response on x.com | It changes only a master playlist (an `.m3u8` URL listing `#EXT-X-STREAM-INF` variants) and returns everything else as it was; tests cover what is left alone. It sends nothing and stores only the chosen quality | Low |
| A test dependency is compromised | linkedom runs only in tests and is never shipped. Lockfile pinned; Dependabot watches npm; CI installs with `--ignore-scripts` | Low |
| Secrets or personal data committed | None are needed. History uses the owner's GitHub noreply address. Secret scanning when available | Low |
| Publishing code the license does not allow | Third-party notices stay in place. The deleted patched copy of Video Quality Fixer (no license) is still in the history; AGENTS.md requires rewriting the history before going public | Medium until the history is rewritten: making the repository public would publish it |
