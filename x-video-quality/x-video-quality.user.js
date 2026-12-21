// ==UserScript==
// @name         X Video Quality
// @namespace    https://github.com/roko-tech/x-userscripts
// @version      1.0.0
// @description  Play X videos at the highest quality, or up to a cap picked from the userscript manager's menu, instead of letting the player switch quality on its own.
// @author       roko-tech
// @homepageURL  https://github.com/roko-tech/x-userscripts/tree/main/x-video-quality
// @supportURL   https://github.com/roko-tech/x-userscripts/issues
// @updateURL    https://raw.githubusercontent.com/roko-tech/x-userscripts/main/x-video-quality/x-video-quality.user.js
// @downloadURL  https://raw.githubusercontent.com/roko-tech/x-userscripts/main/x-video-quality/x-video-quality.user.js
// @match        https://x.com/*
// @match        https://twitter.com/*
// @run-at       document-start
// @inject-into  page
// @grant        unsafeWindow
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @noframes
// ==/UserScript==

(() => {
  "use strict";

  // X streams video over HLS. Its player downloads a master playlist listing the same
  // video at several sizes ("variants") and switches between them as it likes. Before
  // the player reads that playlist, this script removes every variant but one.

  // maxShortSide: the largest shorter side (height for landscape, width for portrait)
  // the choice allows. Lowest allows none, so it falls back to the smallest variant.
  const CHOICES = [
    { name: "Best", label: "Best available", maxShortSide: Infinity },
    { name: "1080p", label: "1080p or lower", maxShortSide: 1080 },
    { name: "720p", label: "720p or lower", maxShortSide: 720 },
    { name: "Lowest", label: "Lowest", maxShortSide: 0 },
    { name: "Auto", label: "Auto (X's player decides)", maxShortSide: null },
  ];
  const page = typeof unsafeWindow === "undefined" ? window : unsafeWindow;

  function chosen() {
    const name = GM_getValue("quality", "Best");
    return CHOICES.find((choice) => choice.name === name) || CHOICES[0];
  }

  // Keeps the variant with the largest shorter side within the limit (the higher
  // bandwidth on a tie), or the smallest variant when none fits. Every other line,
  // such as the header and the audio tracks, is kept as it is.
  function keepOneVariant(playlist, maxShortSide) {
    const lines = playlist.split("\n");
    const variants = [];
    lines.forEach((line, index) => {
      if (!line.startsWith("#EXT-X-STREAM-INF:")) return;
      let uri = index + 1;
      while (uri < lines.length && (!lines[uri].trim() || lines[uri].startsWith("#"))) uri += 1;
      const size = /RESOLUTION=(\d+)x(\d+)/.exec(line);
      const bandwidth = /[:,]BANDWIDTH=(\d+)/.exec(line);
      variants.push({
        lines: [index, uri],
        shortSide: size ? Math.min(Number(size[1]), Number(size[2])) : 0,
        bandwidth: bandwidth ? Number(bandwidth[1]) : 0,
      });
    });
    if (variants.length < 2) return playlist;

    const bySize = [...variants].sort((a, b) => a.shortSide - b.shortSide || a.bandwidth - b.bandwidth);
    const fitting = bySize.filter((variant) => variant.shortSide <= maxShortSide);
    const kept = fitting.length ? fitting[fitting.length - 1] : bySize[0];
    const dropped = new Set(variants.filter((variant) => variant !== kept).flatMap((variant) => variant.lines));
    return lines.filter((_, index) => !dropped.has(index)).join("\n");
  }

  function rewrite(request, body) {
    if (
      typeof body !== "string" ||
      !body.includes("#EXT-X-STREAM-INF:") ||
      !/\.m3u8(?:[?#]|$)/.test(request.responseURL)
    ) {
      return body;
    }
    const { maxShortSide } = chosen();
    return maxShortSide === null ? body : keepOneVariant(body, maxShortSide);
  }

  // X's player reads both properties, so both return the rewritten playlist.
  const prototype = page.XMLHttpRequest.prototype;
  for (const property of ["responseText", "response"]) {
    const original = Object.getOwnPropertyDescriptor(prototype, property);
    if (!original || !original.configurable || typeof original.get !== "function") continue;
    Object.defineProperty(prototype, property, {
      ...original,
      get() {
        return rewrite(this, original.get.call(this));
      },
    });
  }

  let commands = [];
  function showMenu() {
    for (const command of commands) GM_unregisterMenuCommand(command);
    const current = chosen();
    commands = CHOICES.map((choice) =>
      GM_registerMenuCommand(`${choice === current ? "\u2713" : "\u2003"} ${choice.label}`, () => {
        GM_setValue("quality", choice.name);
        showMenu();
      }),
    );
  }
  showMenu();
})();
