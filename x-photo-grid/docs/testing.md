# Testing strategy

The main risks are styling the wrong carousel, covering the photo link so a
click opens the post instead of X's viewer, and X changing its markup.

## Automated checks

```powershell
# from the repository root
npm ci
npm test
python scripts/verify.py
python -m unittest discover -s tests -v
git diff --check
```

`npm test` runs every script's tests; `node --test x-photo-grid/tests/userscript.test.mjs` runs only this one.

The tests run the userscript against markup shaped like X's carousel (see the
[overview](architecture/overview.md)) in linkedom, then check which elements
each rule of the added stylesheet matches:

- 2, 3 and 4 photo carousels get the grid, the 16:9 box and hidden buttons;
- with 3 photos only the first spans two rows;
- only the slide, link wrapper, link and image are sized, never the badge layer;
- a quoted post's photos become a grid, separately from the quoting post's own
  carousel;
- 5 photos, any video, 1 photo, and a single photo outside a carousel are left
  alone;
- the script adds one style element and changes no other markup.

linkedom has no layout, so the tests can't show the rendered grid, where clicks
land or whether the viewer opens.

## Live check

Before release, run the exact reviewed script on x.com while logged in. Verify:

1. 2, 3 and 4 photo posts show as grids, in the timeline and on the post's own
   page;
2. the center of every grid cell hits that photo's link
   (`document.elementFromPoint(...).closest('a[href$="/photo/N"]')`), and a
   real click on a photo other than the first opens X's viewer on that photo;
3. posts with 5 or more photos, and posts mixing photos with video, keep the
   carousel;
4. disabling the script and reloading brings X's carousel back.

### Results

2026-12-21, Brave, X's redesigned site. The stylesheet was added to an open
x.com page by running the script's code, not installed through Violentmonkey.

- 2, 3 and 4 photo posts became 16:9 grids in the Following timeline, in search
  results and on a post's own page.
- On a post's quotes page, 6 quote cards embedding a 2-photo post showed it
  as a grid inside the card.
- Every grid cell's center hit its own photo link: 2, 3 and 4 photo grids, and
  the quote cards. Clicking the second photo of a 3-photo grid opened X's
  viewer at `/photo/2`.
- 54 posts mixing photos and video, 3 of them with GIFs, and posts with 5 to 20
  photos kept the carousel. GIF slides, like video slides, have no `/photo/N`
  link.
- On a profile's Media tab the stylesheet matched nothing.
- Not seen live, checked only with test markup: a photo showing a badge such
  as ALT.
- Not done: installing through Violentmonkey and loading x.com fresh with the
  script in place.

2026-12-31, Brave, X's newest ScrollSnap carousel layout. The reviewed
stylesheet was added to a live post page by running the script's code, not
installed through Violentmonkey.

- A 3-photo post showed the 16:9 grid (one tall photo on the left, two stacked
  on the right). Every cell's center hit its own photo link: `/photo/1`,
  `/photo/2` and `/photo/3`. Clicking the second photo opened X's viewer at
  `/photo/2`.
- The previous layout's 15 tests still pass; the new layout adds 13 tests for
  2 to 4 photos, mixed media, 5 photos, quotes and the badge layer.
- Not yet checked live in the newest layout: 2-photo and 4-photo posts, posts
  with 5 or more photos or mixed video, quote cards, and a fresh page load
  through Violentmonkey.
