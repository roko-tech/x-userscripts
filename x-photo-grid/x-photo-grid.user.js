// ==UserScript==
// @name         X Photo Grid
// @namespace    https://github.com/roko-tech/x-photo-grid
// @version      0.1.1
// @description  Restore X multi-photo posts to the classic 2-4 image grid.
// @author       roko-tech
// @homepageURL  https://github.com/roko-tech/x-photo-grid
// @supportURL   https://github.com/roko-tech/x-photo-grid/issues
// @match        https://x.com/*
// @match        https://twitter.com/*
// @run-at       document-start
// @sandbox      raw
// @inject-into  page
// @grant        none
// @noframes
// ==/UserScript==

(() => {
  "use strict";

  const FLAG_NAME = "rweb_media_carousel_enabled";

  function restorePhotoGrid(state) {
    const featureSwitch = state?.featureSwitch;
    const configs = [
      featureSwitch?.defaultConfig,
      featureSwitch?.user?.config,
    ];

    for (const config of configs) {
      const flag = config?.[FLAG_NAME];
      if (flag && typeof flag === "object") {
        flag.value = false;
      }
    }

    return state;
  }

  let initialState;

  try {
    const descriptor = Object.getOwnPropertyDescriptor(
      window,
      "__INITIAL_STATE__",
    );

    if (descriptor && "value" in descriptor) {
      initialState = restorePhotoGrid(descriptor.value);
    }

    Object.defineProperty(window, "__INITIAL_STATE__", {
      configurable: true,
      enumerable: true,
      get() {
        return initialState;
      },
      set(value) {
        initialState = restorePhotoGrid(value);
      },
    });

    Object.defineProperty(window, "__X_PHOTO_GRID__", {
      configurable: false,
      enumerable: false,
      value: Object.freeze({ version: "0.1.1" }),
      writable: false,
    });
  } catch {
    // Leave X untouched if its bootstrap object cannot be patched safely.
  }
})();
