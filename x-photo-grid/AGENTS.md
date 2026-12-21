# X Photo Grid: agent instructions

The repository [AGENTS.md](../AGENTS.md) applies here. This file adds what is specific to X Photo Grid.

## Verification

Run the repository commands from the root (see [AGENTS.md](../AGENTS.md)). `node --test x-photo-grid/tests/userscript.test.mjs` runs only this script's tests.

There is no build step; the `.user.js` source is the distributable artifact. Do not claim that the VM-based tests prove userscript-manager injection, current X rendering, or native viewer behavior; those require the live smoke test in [docs/testing.md](docs/testing.md).

## Code Review Rules

- Flag any new origin, userscript grant, network request, storage, telemetry, remote update URL, or dependency unless the change is explicitly required and the threat model is updated.
- Treat mutations beyond `rweb_media_carousel_enabled` as consequential scope expansion. Preserve X's native links/viewer and the fail-closed no-op behavior.
