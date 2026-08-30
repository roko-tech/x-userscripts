# Threat model

- Status: Current
- Owner: `@rokogan`
- Last reviewed: 2026-08-30

## Scope and assets

The scope is one userscript running at `document-start` on top-level `x.com`
and `twitter.com` pages. The important assets are the integrity of the X page,
the user's authenticated X session, the reviewed userscript source, and the
repository/CI supply chain.

The script does not read cookies or storage, process post content, collect data,
write logs, send network requests, expose an API, or persist state.

## Trust boundary

```mermaid
flowchart LR
    Manager[Userscript manager] --> Script[Reviewed local script]
    Untrusted[X page, bootstrap state, and settings response] --> Script
    Script -->|one named boolean mutation| State[Bootstrap or help/settings]
    State --> XApp[X web application]
```

## Threat register

| Scenario | Impact | Control | Residual risk |
| --- | --- | --- | --- |
| X changes the bootstrap object or settings response | Page malfunction | Exact state paths and endpoint, guarded object checks, unchanged-response fallback, automated changed-shape tests | Undocumented browser changes still require a live smoke test |
| Script changes unrelated X behavior | Unexpected UI or account risk | Only one named boolean is mutated; unrelated-flag test; no clicks or requests | X may reuse the flag more broadly in the future |
| Response interception alters unrelated traffic | Data or page corruption | Only `help/settings` response text is eligible; unrelated endpoints and malformed responses are returned unchanged and tested | X may move settings to another transport or endpoint |
| Compromised update or repository | Code executes in an authenticated origin | Private repo, no remote update URL, review exact artifact, read-only CI, required SHA-pinned GitHub Actions | Manual installation still depends on the userscript manager |
| Sensitive data leaks through diagnostics | Account/privacy exposure | No telemetry or logging; fixtures contain no real data | Release screenshots must be reviewed manually |
| Overbroad frame or origin injection | Script affects unrelated content | Exact HTTPS matches and `@noframes` | X controls content within the matched top-level page |

Review this model when adding permissions, remote updates, network access,
storage, DOM manipulation, additional origins, dependencies, or release
automation.
