// ==UserScript==
// @name         X Photo Grid
// @namespace    https://github.com/roko-tech/x-photo-grid
// @version      0.3.0
// @description  Show X posts with 2 to 4 photos as the classic photo grid instead of a sideways carousel.
// @author       roko-tech
// @homepageURL  https://github.com/roko-tech/x-userscripts/tree/main/x-photo-grid
// @supportURL   https://github.com/roko-tech/x-userscripts/issues
// @updateURL    https://raw.githubusercontent.com/roko-tech/x-userscripts/main/x-photo-grid/x-photo-grid.user.js
// @downloadURL  https://raw.githubusercontent.com/roko-tech/x-userscripts/main/x-photo-grid/x-photo-grid.user.js
// @match        https://x.com/*
// @match        https://twitter.com/*
// @run-at       document-start
// @grant        none
// @noframes
// ==/UserScript==

(() => {
  "use strict";

  // X shows a post's media in a sideways carousel. The earlier redesigned layout (December 2026) is:
  //   box (its padding-bottom sets the height) > div > carousel (bleed-limit variables)
  //     > bleed > scroller > one slide per item > div > link wrapper > a[href$="/photo/N"] > img
  //   The carousel's other children are the previous and next buttons.
  // The newest layout uses ScrollSnap instead:
  //   box > nav[role="navigation"] > div (row) > prev button, div[data-testid="ScrollSnap-SwipeableList"]
  //     > div[role="tablist"][data-testid="ScrollSnap-List"] (scroller) > div[role="presentation"] (slide)
  //       > div[style*="aspect-ratio"] > div > div (link wrapper) > a[href$="/photo/N"] > img
  //     and next button. The two extra buttons inside the swipeable list are display:none in X's own CSS.
  // A carousel becomes a grid only when it has 2 to 4 slides and links to photo 1 to N,
  // so every slide is a photo. Each rule below repeats that test: CSS can't nest :has().
  const CAROUSEL = '[style*="--x-carousel-bleed-limit"]';
  const SCROLLER = `${CAROUSEL} > div:first-child > div`;
  const SNAP_BOX = 'div[style*="padding-bottom"]';
  const SNAP_LIST = 'div[data-testid="ScrollSnap-SwipeableList"] > div[role="tablist"][data-testid="ScrollSnap-List"]';
  const SNAP_PATH = `> nav[role="navigation"] > div > ${SNAP_LIST}`;
  const SNAP_SCROLLER = `${SNAP_BOX} ${SNAP_PATH}`;
  const SNAP_ROW = `${SNAP_BOX} > nav[role="navigation"] > div`;

  function grid(element, pathToSlides, counts = [2, 3, 4]) {
    return counts
      .map((count) => {
        let selector = `${element}:has(${pathToSlides} > :nth-child(${count}):last-child)`;
        for (let photo = 1; photo <= count; photo += 1) {
          selector += `:has(a[href$="/photo/${photo}"])`;
        }
        return selector;
      })
      .join(", ");
  }

  const box = [
    grid(SNAP_BOX, `> div > ${CAROUSEL} > div:first-child > div`),
    grid(SNAP_BOX, SNAP_PATH)
  ].join(", ");
  const carousel = `:is(${grid(CAROUSEL, "> div:first-child > div")})`;
  const snapRow = `:is(${grid(SNAP_ROW, `> ${SNAP_LIST}`)})`;
  const scroller = `:is(${grid(SCROLLER, "")}, ${grid(SNAP_SCROLLER, "")})`;
  const snapScroller = `:is(${grid(SNAP_SCROLLER, "")})`;
  const threePhotos = `:is(${grid(SCROLLER, "", [3])}, ${grid(SNAP_SCROLLER, "", [3])})`;

  const style = document.createElement("style");
  style.id = "x-photo-grid";
  style.textContent = `
${box} { padding-bottom: 56.25% !important; }
${carousel} > :not(:first-child) { display: none !important; }
${carousel} > :first-child { height: 100% !important; margin: 0 !important; }
${snapRow} > [data-testid="ScrollSnap-prevButtonWrapper"],
${snapRow} > [data-testid="ScrollSnap-nextButtonWrapper"] { display: none !important; }
${scroller} {
  display: grid !important;
  grid-template-columns: 1fr 1fr;
  grid-auto-rows: 1fr;
  gap: 2px !important;
  height: 100% !important;
  margin: 0 !important;
  padding: 0 !important;
  overflow: hidden !important;
  border-radius: 16px;
}
${threePhotos} > :first-child { grid-row: span 2; }
${scroller} > * {
  width: auto !important;
  height: auto !important;
  min-width: 0;
  min-height: 0;
  aspect-ratio: auto !important;
  border-radius: 0 !important;
}
${scroller} > * > div, ${scroller} > * div:has(> a), ${scroller} > * a, ${scroller} > * img {
  width: 100% !important;
  height: 100% !important;
  border-radius: 0 !important;
}
${snapScroller} > * > div > div {
  width: 100% !important;
  height: 100% !important;
  border-radius: 0 !important;
}
${scroller} > * > div { aspect-ratio: auto !important; }
${scroller} > * img { object-fit: cover !important; }
`;
  document.documentElement.append(style);
})();
