# X Photo Grid: agent instructions

The repository [AGENTS.md](../AGENTS.md) applies here. This file adds what is specific to X Photo Grid.

## Verification

Run the repository commands from the root (see [AGENTS.md](../AGENTS.md)). `node --test x-photo-grid/tests/userscript.test.mjs` runs only this script's tests.

There is no build step; the `.user.js` source is the distributable artifact. The tests check selectors against markup shaped like X's, with no layout. Do not claim they prove how X renders the grid, where clicks land or that the viewer opens; those need the live check in [docs/testing.md](docs/testing.md).

## Code Review Rules

- The script only adds one stylesheet ([ADR-0003](docs/architecture/decisions/0003-style-x-carousel-as-grid.md)). Flag any JavaScript that changes X's elements, listens to events or reads page data, and any new origin, grant, request, storage, telemetry or dependency, unless the change requires it and the threat model is updated.
- Only carousels with 2 to 4 slides that are all photos may become a grid. Flag a selector that can match other carousels, video slides or anything outside a carousel.
- Flag any rule that sizes or moves an element other than the slide, its link wrapper, the link and the image. A stretched layer above the photo catches clicks meant for X's viewer; the live click check must be repeated after such a change.
