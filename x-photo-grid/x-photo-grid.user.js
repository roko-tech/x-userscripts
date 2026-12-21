// ==UserScript==
// @name         X Photo Grid
// @namespace    https://github.com/roko-tech/x-photo-grid
// @version      0.2.0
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

  // X shows a post's media in a sideways carousel, shaped like this (December 2026):
  //   box (its padding-bottom sets the height) > div > carousel (bleed-limit variables)
  //     > bleed > scroller > one slide per item > div > link wrapper > a[href$="/photo/N"] > img
  //   The carousel's other children are the previous and next buttons.
  // A carousel becomes a grid only when it has 2 to 4 slides and links to photo 1 to N,
  // so every slide is a photo. Each rule below repeats that test: CSS can't nest :has().
  const CAROUSEL = '[style*="--x-carousel-bleed-limit"]';
  const SCROLLER = `${CAROUSEL} > div:first-child > div`;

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

  const box = grid('div[style*="padding-bottom"]', `> div > ${CAROUSEL} > div:first-child > div`);
  const carousel = `:is(${grid(CAROUSEL, "> div:first-child > div")})`;
  const scroller = `:is(${grid(SCROLLER, "")})`;
  const threePhotos = `:is(${grid(SCROLLER, "", [3])})`;

  const style = document.createElement("style");
  style.id = "x-photo-grid";
  style.textContent = `
${box} { padding-bottom: 56.25% !important; }
${carousel} > :not(:first-child) { display: none !important; }
${carousel} > :first-child { height: 100% !important; margin: 0 !important; }
${scroller} {
  display: grid !important;
  grid-template-columns: 1fr 1fr;
  grid-auto-rows: 1fr;
  gap: 2px !important;
  height: 100% !important;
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
${scroller} > * img { object-fit: cover !important; }
`;
  document.documentElement.append(style);
})();
