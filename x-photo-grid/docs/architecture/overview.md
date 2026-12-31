# Architecture overview

- Status: Current
- Owner: `@rokogan`
- Last reviewed: 2026-12-31

## System context

```mermaid
flowchart LR
    User[Desktop X user] --> Manager[Userscript manager]
    Manager -->|document-start| Script[X Photo Grid]
    Script -->|adds one stylesheet| Page[X page]
    Page -->|2-4 photo carousels shown as a grid| User
```

The only runtime artifact is `x-photo-grid.user.js`. At `document-start` it
adds one `<style id="x-photo-grid">` element to the page and ends. The browser
applies the rules to carousels as X renders them, including after X's in-page
navigation.

## X's carousel

On X's earliest redesigned layout (December 2026) a post's media is shaped like this:

```text
div[style*="padding-bottom"]               box: its padding sets the height
  div                                      absolutely positioned filler
    div[style*="--x-carousel-bleed-limit"] carousel
      div                                  bleed: negative margins into the gutters
        div                                scroller: horizontal flex, one slide per item
          div[style*="aspect-ratio"]       slide
            div
              div                          link wrapper
                a[href$="/photo/N"]        N: the item's position among the post's media
                  img
              div                          badge layer, absolutely positioned
      div                                  previous button
      div                                  next button
```

A video slide has no `/photo/N` link. The same shape is used in the timeline,
on a post's own page and inside quoted posts.

The newest layout (December 2026, live 2026-12-31) uses ScrollSnap instead:

```text
div[style*="padding-bottom"]               box: its padding sets the height
  nav[role="navigation"]
    div
      div[data-testid="ScrollSnap-prevButtonWrapper"]
      div[data-testid="ScrollSnap-SwipeableList"]
        div[role="tablist"][data-testid="ScrollSnap-List"]   scroller
          div[role="presentation"]        slide
            div[style*="aspect-ratio"]
              div
                div                       link wrapper
                  a[href$="/photo/N"]     N: the item's position among the post's media
                    img
                  div                     badge layer, absolutely positioned
        button                            X hides these itself
      div[data-testid="ScrollSnap-nextButtonWrapper"]
```

Both shapes are handled; the stylesheet matches only carousels with 2 to 4
slides and photo links 1 to N.

## Rules

Every rule applies only to a carousel with 2 to 4 slides and links to photo 1
to N, so every slide is a photo. CSS cannot nest `:has()`, so each rule repeats
that test from its own element.

1. The box gets `padding-bottom: 56.25%`, the classic 16:9.
2. The previous and next buttons are hidden, and the bleed loses its margins.
3. The scroller becomes a two-column grid with 2 px gaps and rounded corners.
   With 3 photos, the first spans both rows.
4. The slide, its first `div`, the link wrapper, the link and the image fill
   their cell; the image keeps `object-fit: cover`. The badge layer is left
   alone, so it can't cover the photo link.

There is no server, build output, background process, storage, configuration,
secret, log or telemetry. X's elements, links, viewer and media remain owned
by X. The current choice is recorded in
[ADR-0003](decisions/0003-style-x-carousel-as-grid.md).
