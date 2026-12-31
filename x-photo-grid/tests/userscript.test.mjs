import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import { parseHTML } from "linkedom";

const script = readFileSync(
  new URL("../x-photo-grid.user.js", import.meta.url),
  "utf8",
);

// Markup shaped like X's media carousel on the redesigned site (checked live
// 2026-12-21), trimmed to the elements and attributes the script relies on.
// A photo slide links to /photo/N, N being its position among all the post's
// media. A video slide has no such link.
function slide(kind, position) {
  const media =
    kind === "photo"
      ? `<a href="/someone/status/1/photo/${position}" aria-label="Image"><img alt="Image" src="photo.jpg"></a>`
      : `<video poster="poster.jpg"></video><img alt="" src="poster.jpg">`;
  return `<div class="slide" style="aspect-ratio: 0.8 / 1"><div class="slide-inner"><div class="link-wrapper" data-slot="xds-context-menu-trigger">${media}</div><div class="badges"></div></div></div>`;
}

function carousel(kinds) {
  return `<div class="box" style="padding-bottom: calc(69.9395% - 2.798px)"><div class="fill"><div class="carousel" style="--x-carousel-bleed-limit-start: 372px; --x-carousel-bleed-limit-end: 492px;"><div class="bleed"><div class="scroller" data-scroll-fade="end">${kinds
    .map((kind, index) => slide(kind, index + 1))
    .join("")}</div></div><div class="previous" inert><button aria-label="Previous media"></button></div><div class="next"><button aria-label="Next media"></button></div></div></div></div>`;
}

function post(media, quoted = "") {
  return `<div role="article" data-href="/someone/status/1"><article role="none"><div id="post-attachments">${media}${quoted}</div></article></div>`;
}

function quote(media) {
  return `<div data-slot="embedded-tweet-frame"><div role="article" data-href="/other/status/2"><article role="none"><div id="quote-attachments">${media}</div></article></div></div>`;
}

// Markup shaped like X's newest ScrollSnap carousel (checked live 2026-12-31).
// A photo slide links to /photo/N; a video slide has no such link. The badge
// layer sits above the link, so stretching it would catch clicks meant for X's viewer.
function snapSlide(kind, position) {
  const media =
    kind === "photo"
      ? `<a href="/someone/status/1/photo/${position}" aria-label="Image"><div><div data-testid="tweetPhoto"><img alt="Image" src="photo.jpg"></div></div></a><div class="badges"><div><div></div></div></div>`
      : `<video poster="poster.jpg"></video><img alt="" src="poster.jpg"><div class="badges"></div>`;
  return `<div role="presentation" class="slide"><div class="slide-inner" style="aspect-ratio: 0.8 / 1"><div class="media"><div class="link-wrapper">${media}</div></div></div></div>`;
}

function snapCarousel(kinds) {
  return `<div class="box" style="padding-bottom: 68%"><nav role="navigation"><div><div class="previous" data-testid="ScrollSnap-prevButtonWrapper"><button aria-label="Previous media"></button></div><div data-testid="ScrollSnap-SwipeableList"><div class="scroller" role="tablist" data-testid="ScrollSnap-List" style="margin-left: -14px; padding-left: 16px; margin-right: -14px; padding-right: 16px;">${kinds
    .map((kind, index) => snapSlide(kind, index + 1))
    .join("")}</div><button></button><button></button></div><div class="next" data-testid="ScrollSnap-nextButtonWrapper"><button aria-label="Next media"></button></div></div></nav></div>`;
}

const singlePhoto = `<div class="box" style="padding-bottom: 56%"><div class="fill"><a href="/someone/status/1/photo/1"><img alt="Image" src="photo.jpg"></a></div></div>`;

function load(body) {
  const { document } = parseHTML(
    `<!DOCTYPE html><html><head></head><body>${body}</body></html>`,
  );
  const before = document.body.innerHTML;
  vm.runInNewContext(script, { document });
  const style = document.getElementById("x-photo-grid");
  const rules = style.textContent
    .split("}")
    .map((rule) => rule.trim())
    .filter(Boolean)
    .map((rule) => {
      const [selector, declarations] = rule.split("{");
      return { selector: selector.trim(), declarations: declarations.trim() };
    });
  // The declarations of every rule that matches an element.
  const styled = (element) =>
    rules
      .filter(({ selector }) => element.matches(selector))
      .map(({ declarations }) => declarations)
      .join(" ");
  return { before, document, style, styled };
}

const photos = (count) => Array(count).fill("photo");

test("adds one style element and changes nothing else", () => {
  const { before, document, style } = load(post(carousel(photos(2))));

  assert.equal(document.querySelectorAll("style").length, 1);
  assert.equal(style.parentNode, document.documentElement);
  assert.equal(document.body.innerHTML, before);
});

for (const count of [2, 3, 4]) {
  test(`${count} photos become a 16:9 grid without the carousel buttons`, () => {
    const { document, styled } = load(post(carousel(photos(count))));

    assert.match(styled(document.querySelector(".box")), /padding-bottom: 56\.25% !important/);
    assert.match(styled(document.querySelector(".scroller")), /display: grid !important/);
    assert.match(styled(document.querySelector(".bleed")), /margin: 0 !important/);
    assert.match(styled(document.querySelector(".previous")), /display: none !important/);
    assert.match(styled(document.querySelector(".next")), /display: none !important/);
    for (const element of document.querySelectorAll(".slide")) {
      assert.match(styled(element), /aspect-ratio: auto !important/);
    }
  });
}

test("in a 3-photo grid the first photo takes the whole left column", () => {
  const { document, styled } = load(post(carousel(photos(3))));
  const [first, ...others] = document.querySelectorAll(".slide");

  assert.match(styled(first), /grid-row: span 2/);
  for (const element of others) {
    assert.doesNotMatch(styled(element), /grid-row/);
  }

  const four = load(post(carousel(photos(4))));
  assert.doesNotMatch(four.styled(four.document.querySelector(".slide")), /grid-row/);
});

test("only the photo link fills a cell, not the badge layer above it", () => {
  // The badge layer sits on top of the photo. Stretching it would catch
  // clicks meant for the photo, which then open the post instead of X's viewer.
  const { document, styled } = load(post(carousel(photos(2))));

  for (const selector of [".slide-inner", ".link-wrapper", "a", "img"]) {
    assert.match(styled(document.querySelector(selector)), /height: 100% !important/, selector);
  }
  assert.equal(styled(document.querySelector(".badges")), "");
});

test("a quoted post's photos become a grid too", () => {
  const { document, styled } = load(post("", quote(carousel(photos(2)))));

  assert.match(styled(document.querySelector(".scroller")), /display: grid/);
  assert.match(styled(document.querySelector(".box")), /padding-bottom: 56\.25%/);
});

const leftAlone = {
  "5 photos": carousel(photos(5)),
  "a video and a photo": carousel(["video", "photo"]),
  "a photo and a video": carousel(["photo", "video"]),
  "3 photos and a video": carousel(["photo", "photo", "photo", "video"]),
  "2 videos": carousel(["video", "video"]),
  "1 photo in a carousel": carousel(photos(1)),
  "1 photo without a carousel": singlePhoto,
};

for (const [name, media] of Object.entries(leftAlone)) {
  test(`${name}: left as X shows it`, () => {
    const { document, styled } = load(post(media));

    for (const element of document.body.querySelectorAll("*")) {
      assert.equal(styled(element), "", element.className || element.tagName);
    }
  });
}

test("a grid in a quote leaves the quoting post's own carousel alone", () => {
  const { document, styled } = load(
    post(carousel(photos(5)), quote(carousel(photos(2)))),
  );
  const [own, quoted] = document.querySelectorAll(".scroller");

  assert.equal(styled(own), "");
  assert.match(styled(quoted), /display: grid/);
});

for (const count of [2, 3, 4]) {
  test(`newest layout: ${count} photos become a 16:9 grid and hide the ScrollSnap arrows`, () => {
    const { document, styled } = load(post(snapCarousel(photos(count))));

    assert.match(styled(document.querySelector(".box")), /padding-bottom: 56\.25% !important/);
    assert.match(styled(document.querySelector(".scroller")), /display: grid !important/);
    assert.match(styled(document.querySelector(".previous")), /display: none !important/);
    assert.match(styled(document.querySelector(".next")), /display: none !important/);
    for (const element of document.querySelectorAll(".slide")) {
      assert.match(styled(element), /aspect-ratio: auto !important/);
    }
  });
}

test("newest layout: the first photo spans both rows in a 3-photo grid", () => {
  const { document, styled } = load(post(snapCarousel(photos(3))));
  const [first, ...others] = document.querySelectorAll(".slide");

  assert.match(styled(first), /grid-row: span 2/);
  for (const element of others) {
    assert.doesNotMatch(styled(element), /grid-row/);
  }

  const four = load(post(snapCarousel(photos(4))));
  assert.doesNotMatch(four.styled(four.document.querySelector(".slide")), /grid-row/);
});

test("newest layout: only the photo link fills a cell, not the badge layer above it", () => {
  const { document, styled } = load(post(snapCarousel(photos(2))));

  for (const selector of [".slide-inner", ".media", ".link-wrapper", "a", "img"]) {
    assert.match(styled(document.querySelector(selector)), /height: 100% !important/, selector);
  }
  assert.equal(styled(document.querySelector(".badges")), "");
});

const snapLeftAlone = {
  "5 photos": snapCarousel(photos(5)),
  "a video and a photo": snapCarousel(["video", "photo"]),
  "a photo and a video": snapCarousel(["photo", "video"]),
  "3 photos and a video": snapCarousel(["photo", "photo", "photo", "video"]),
  "2 videos": snapCarousel(["video", "video"]),
  "1 photo in a carousel": snapCarousel(photos(1)),
};

for (const [name, media] of Object.entries(snapLeftAlone)) {
  test(`newest layout: ${name} are left as X shows them`, () => {
    const { document, styled } = load(post(media));

    for (const element of document.body.querySelectorAll("*")) {
      assert.equal(styled(element), "", element.className || element.tagName);
    }
  });
}

test("newest layout: a grid in a quoted post leaves the quoting post's own carousel alone", () => {
  const quoted = `<div class="quote-card" role="link">${snapCarousel(photos(2))}</div>`;
  const { document, styled } = load(post(snapCarousel(photos(5)), quoted));
  const own = document.querySelectorAll(".scroller")[0];
  const quotedScroller = document.querySelectorAll(".scroller")[1];

  assert.equal(styled(own), "");
  assert.match(styled(quotedScroller), /display: grid/);
});

test("newest layout: adds one stylesheet and changes nothing else", () => {
  const { before, document, style } = load(post(snapCarousel(photos(2))));

  assert.equal(document.querySelectorAll("style").length, 1);
  assert.equal(style.parentNode, document.documentElement);
  assert.equal(document.body.innerHTML, before);
});
