"use strict";

// Runs the userscript against markup shaped like X's posts and checks which fix each post gets.
// linkedom has no layout and no :dir(), so :dir(rtl) is stood in for by its rule for dir="auto":
// the first letter decides. How the text looks is checked by hand on x.com (README.md).

const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { parseHTML } = require("linkedom");

const SOURCE = readFileSync(path.join(__dirname, "x-rtl-posts.user.js"), "utf8");
const link = (text) => `<span><a href="/x">${text}</a></span>`;

function loadPage() {
  const { document } = parseHTML("<!doctype html><html><head></head><body></body></html>");
  let changed;
  let frames = [];
  let framesRequested = 0;
  vm.runInNewContext(SOURCE, {
    document,
    NodeFilter: { SHOW_TEXT: 4 },
    MutationObserver: class {
      constructor(callback) {
        changed = callback;
      }
      observe() {}
    },
    requestAnimationFrame: (callback) => {
      framesRequested += 1;
      frames.push(callback);
    },
  });

  return {
    document,
    changed: () => changed(),
    framesRequested: () => framesRequested,
    addPost(html) {
      const article = document.createElement("article");
      article.innerHTML = `<div dir="auto" lang="ar"><span id="1-text"><span>${html}</span></span></div>`;
      document.body.append(article);
      const post = article.firstElementChild;
      post.matches = (selector) => {
        assert.equal(selector, ":dir(rtl)");
        return /[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(post.textContent.match(/\p{L}/u)?.[0] ?? "");
      };
      return post;
    },
    scan() {
      changed();
      const due = frames;
      frames = [];
      for (const frame of due) frame();
    },
  };
}

const CASES = [
  ["Arabic after an English word", "iPhone يصل اليوم إلى الأسواق.", "post"],
  ["Hebrew after an English word", "iPhone מגיע היום לחנויות.", "post"],
  ["Arabic after a mention", `${link("@someone")} مرحبا كيف حالك؟`, "post"],
  ["a mention on its own line, then Arabic", `${link("@someone")}\nمرحبا كيف حالك؟`, "post"],
  ["Arabic lines, the first starting in English", "iPhone يصل اليوم.\nالسعر لم يعلن بعد.", "post"],
  ["an English line, then Arabic", "Hello there!\nمرحبا بكم جميعا.", "lines"],
  ["English, then Arabic with a link line", `Good morning all.\nصباح الخير جميعا.\n${link("example.com")}`, "lines"],
  ["Arabic from the first letter", "وصل iPhone 17 Pro Max اليوم", null],
  ["Arabic first, then English", "مرحبا بكم جميعا.\nHello there!", null],
  ["English only", "A normal English post.", null],
  ["mostly English with Arabic words", "The word of the day is مرحبا بالجميع", null],
  ["an English line that starts with an Arabic word", "Today's word:\nمرحبا means hello in Arabic", null],
  ["Russian with one Arabic word", "Привет всем, новое слово: سلام", null],
  ["English with an Arabic hashtag", `Breaking news tonight ${link("#السعودية")}`, null],
  ["links only", `${link("@someone")} ${link("#السعودية")}`, null],
  ["no letters", "2026 🎉", null],
];

for (const [name, html, expected] of CASES) {
  test(`${name}: ${expected ?? "left alone"}`, () => {
    const page = loadPage();
    const post = page.addPost(html);
    const before = post.innerHTML;
    page.scan();
    assert.equal(post.getAttribute("data-rtl-fix"), expected);
    // X Quran Font finds posts by dir="auto", and X's own nodes must stay where X put them.
    assert.equal(post.getAttribute("dir"), "auto");
    assert.equal(post.innerHTML, before);
  });
}

test("a post inside a link is still read", () => {
  const page = loadPage();
  const post = page.addPost("iPhone يصل اليوم إلى الأسواق.");
  const outer = page.document.createElement("a");
  post.parentElement.append(outer);
  outer.append(post);
  page.scan();
  assert.equal(post.getAttribute("data-rtl-fix"), "post");
});

test("rechecks a post when X swaps its text", () => {
  const page = loadPage();
  const post = page.addPost("iPhone يصل اليوم إلى الأسواق.");
  page.scan();
  assert.equal(post.getAttribute("data-rtl-fix"), "post");
  post.querySelector("span span").textContent = "The iPhone arrives today.";
  page.scan();
  assert.equal(post.hasAttribute("data-rtl-fix"), false);
});

test("text outside posts is left alone", () => {
  const page = loadPage();
  const bio = page.document.createElement("div");
  bio.setAttribute("dir", "auto");
  bio.setAttribute("lang", "ar");
  bio.textContent = "iPhone يصل اليوم إلى الأسواق.";
  page.document.body.append(bio);
  page.scan();
  assert.equal(bio.hasAttribute("data-rtl-fix"), false);
});

test("scans at most once per frame", () => {
  const page = loadPage();
  page.changed();
  page.changed();
  assert.equal(page.framesRequested(), 1);
});
