# ADR-0003: Style X's photo carousel as a grid with CSS

- Date: 2026-12-21
- Status: Accepted
- Owners: `@rokogan`
- Supersedes: ADR-0002
- Related: X's December 2026 redesign

## Context

ADR-0001 and ADR-0002 restored the grid by keeping X's `rweb_media_carousel_enabled` flag off, so X drew its own legacy grid. X's December 2026 redesign removed that flag, the `__INITIAL_STATE__` bootstrap object and the legacy grid: none of the 132 code files X loaded mentioned the flag. Turning the grid back on is no longer possible, so 0.1.x did nothing.

On the redesigned site a post's media is a sideways carousel: a box whose `padding-bottom` sets the height, a carousel element carrying `--x-carousel-bleed-limit-*` variables, a scroller with one slide per item, and previous/next buttons. Each photo slide holds a link ending in `/photo/N`, N being the item's position among the post's media. Video slides have no such link. There are no `data-testid` attributes.

## Considered options

### Restyle X's carousel with CSS

One stylesheet turns a 2–4 photo carousel into a grid, using `:has()` to find the right carousels. X keeps its own elements, links and viewer. Depends on the carousel's markup shape. CSS cannot nest `:has()`, so each rule repeats the photo test.

### Mark carousels from JavaScript, then style them

A `MutationObserver` tags matching carousels and simple CSS styles the tags. The selectors read more easily, but the script runs on every page change and edits elements that React owns.

### Build a separate grid

Hide X's carousel and render a grid of our own. Full control, but photo clicks, the viewer, keyboard use and accessibility would all have to be rebuilt.

## Decision

Restyle X's carousel with one stylesheet added at `document-start`. A carousel becomes a grid only when it has 2 to 4 slides and contains links to photo 1 to N: N slides with N photo links means every slide is a photo, whatever order X numbers them in. Leave every other carousel, and everything outside carousels, untouched.

The grid keeps the classic look: 16:9, 2 px gaps, rounded outer corners, the first of three photos spanning both rows. Size only the slide, its link wrapper, the link and the image. The empty badge layer above each photo must keep its size, or it covers the photo and a click opens the post instead of the viewer.

Remove the feature-flag, `__INITIAL_STATE__` and XHR code. Add `@updateURL` and `@downloadURL` pointing at this file on `main`, like the repository's other own scripts.

## Consequences and validation

The script no longer runs JavaScript on X's page beyond adding the stylesheet, and needs no page-context injection. It now depends on X's carousel markup instead of a feature flag. If X changes that markup, the selectors stop matching and X's carousel returns.

Automated tests run the script against markup shaped like X's carousel. They check which carousels become a grid, the three-photo layout, quoted posts, and that the badge layer is never styled. Rendering, click targets and the viewer can only be checked live; [testing](../../testing.md) records those checks.
