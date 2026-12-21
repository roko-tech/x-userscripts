# Threat model

- Status: Current
- Owner: `@rokogan`
- Last reviewed: 2026-12-21

## Scope and assets

The scope is one userscript that adds one stylesheet at `document-start` on
top-level `x.com` and `twitter.com` pages. The important assets are the
integrity of the X page, the user's authenticated X session, the reviewed
userscript source, and this repository as its update channel.

The script does not read cookies, storage or post content, collect data, write
logs, send network requests, expose an API, or persist state. After adding the
stylesheet it runs no code.

## Trust boundary

```mermaid
flowchart LR
    Repo[main of this repository] -->|update check| Manager[Userscript manager]
    Manager --> Script[Reviewed script]
    Script -->|one stylesheet| Page[X page, untrusted]
```

## Threat register

| Scenario | Impact | Control | Residual risk |
| --- | --- | --- | --- |
| X changes its carousel markup | Grid stops applying, or styles the wrong element | Rules match only a carousel with 2 to 4 slides that are all photos; tests cover what must be left alone | A changed shape that still matches needs the live check to notice |
| A rule covers the photo link | Clicks open the post instead of the viewer | Only the slide, link wrapper, link and image are sized; a test checks the badge layer is never styled | Live click check after rule changes |
| Compromised update or repository | Code executes in an authenticated origin | Updates come from `main` over HTTPS; only the owner can write; see the [repository threat model](../../../docs/security/threat-model.md) | Auto-update is standing trust in this repository |
| Overbroad frame or origin injection | Script affects unrelated content | Exact HTTPS matches and `@noframes` | X controls content within the matched top-level page |

Review this model when adding permissions, network access, storage, scripts
that touch X's elements, additional origins or dependencies.
