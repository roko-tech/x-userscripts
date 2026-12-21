// ==UserScript==
// @name         X Photo Grid
// @namespace    https://github.com/roko-tech/x-photo-grid
// @version      0.1.3
// @description  Restore X multi-photo posts to the classic 2-4 image grid.
// @author       roko-tech
// @homepageURL  https://github.com/roko-tech/x-userscripts/tree/main/x-photo-grid
// @supportURL   https://github.com/roko-tech/x-userscripts/issues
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

  function disableCarousel(config) {
    const flag = config?.[FLAG_NAME];
    if (!flag || typeof flag !== "object" || flag.value === false) {
      return false;
    }

    flag.value = false;
    return true;
  }

  function restorePhotoGrid(state) {
    const featureSwitch = state?.featureSwitch;
    const configs = [
      featureSwitch?.defaultConfig,
      featureSwitch?.user?.config,
    ];

    for (const config of configs) {
      disableCarousel(config);
    }

    return state;
  }

  function restorePhotoGridSettings(responseURL, responseText) {
    const path = responseURL.split(/[?#]/, 1)[0];
    if (
      !path.endsWith("/1.1/help/settings") &&
      !path.endsWith("/1.1/help/settings.json")
    ) {
      return responseText;
    }

    try {
      const settings = JSON.parse(responseText);
      return disableCarousel(settings?.config)
        ? JSON.stringify(settings)
        : responseText;
    } catch {
      return responseText;
    }
  }

  function interceptSettingsRefresh() {
    const prototype = window.XMLHttpRequest?.prototype;
    const descriptor = prototype
      ? Object.getOwnPropertyDescriptor(prototype, "responseText")
      : undefined;

    if (!descriptor?.configurable || typeof descriptor.get !== "function") {
      return;
    }

    Object.defineProperty(prototype, "responseText", {
      ...descriptor,
      get() {
        return restorePhotoGridSettings(
          this.responseURL,
          descriptor.get.call(this),
        );
      },
    });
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
      value: Object.freeze({ version: "0.1.2" }),
      writable: false,
    });

    interceptSettingsRefresh();
  } catch {
    // Leave X untouched if its bootstrap object cannot be patched safely.
  }
})();
