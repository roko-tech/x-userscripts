// ==UserScript==
// @name         X RTL Posts
// @namespace    https://github.com/roko-tech/x-userscripts
// @version      1.0.0
// @description  Shows Arabic and Hebrew posts right to left on X, even when they start with an English word or a mention.
// @author       roko-tech
// @homepageURL  https://github.com/roko-tech/x-userscripts/tree/main/x-rtl-posts
// @supportURL   https://github.com/roko-tech/x-userscripts/issues
// @updateURL    https://raw.githubusercontent.com/roko-tech/x-userscripts/main/x-rtl-posts/x-rtl-posts.user.js
// @downloadURL  https://raw.githubusercontent.com/roko-tech/x-userscripts/main/x-rtl-posts/x-rtl-posts.user.js
// @match        https://x.com/*
// @match        https://twitter.com/*
// @run-at       document-start
// @grant        none
// @noframes
// ==/UserScript==

(() => {
  "use strict";

  // X gives post text dir="auto", so the first letter sets the direction of the whole post.
  // Posts that start right to left are already fine and are left alone. In the others, this
  // script adds a mark that the stylesheet below turns into a direction. The dir attribute
  // stays as it is, because X Quran Font finds posts by dir="auto".
  const POST_TEXT_SELECTOR = ':is([role="article"], article) [dir="auto"]:is([lang], :has(> [id$="-text"]))';
  const MARK = "data-rtl-fix";

  const LETTER = /\p{L}/u;
  const WORD = /\p{L}[\p{L}\p{M}'’]*/gu;
  const RTL = /[\p{Script=Arabic}\p{Script=Hebrew}]/u;

  const style = document.createElement("style");
  style.textContent = `
    [${MARK}="post"] { direction: rtl !important; }
    [${MARK}="lines"] { unicode-bidi: plaintext !important; }`;
  document.documentElement.append(style);

  // Lines are split by "\n" inside X's text nodes. `text` is the whole line; `own` leaves out
  // links (mentions, hashtags, URLs), which say nothing about the language of the line.
  function linesOf(post) {
    const lines = [{ text: "", own: "" }];
    const walker = document.createTreeWalker(post, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const link = node.parentElement.closest("a");
      const inLink = link !== null && post.contains(link);
      node.data.split("\n").forEach((part, i) => {
        if (i > 0) lines.push({ text: "", own: "" });
        const line = lines.at(-1);
        line.text += part;
        if (!inLink) line.own += part;
      });
    }
    return lines;
  }

  // Counts the lines each choice would show in the wrong direction and returns the best one:
  // "post" (all right to left), "lines" (each line follows its own first letter) or null (as X has it).
  function pickFix(post) {
    if (post.matches(":dir(rtl)")) return null;
    let rtlLines = 0;
    let ltrLines = 0;
    let misreadLines = 0;
    for (const { text, own } of linesOf(post)) {
      const words = own.match(WORD);
      if (!words) continue;
      const isRtl = words.filter((word) => RTL.test(word)).length * 2 >= words.length;
      if (isRtl) rtlLines += 1;
      else ltrLines += 1;
      if (isRtl !== RTL.test(text.match(LETTER)[0])) misreadLines += 1;
    }
    if (ltrLines < rtlLines && ltrLines <= misreadLines) return "post";
    if (misreadLines < rtlLines) return "lines";
    return null;
  }

  // X swaps post text in place (e.g. "Show more"), so every batch of changes re-checks all posts.
  let queued = false;
  function scan() {
    queued = false;
    for (const post of document.querySelectorAll(POST_TEXT_SELECTOR)) {
      const fix = pickFix(post);
      if (fix) post.setAttribute(MARK, fix);
      else post.removeAttribute(MARK);
    }
  }
  new MutationObserver(() => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(scan);
    }
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
})();
