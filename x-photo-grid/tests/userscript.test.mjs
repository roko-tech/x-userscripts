import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const script = readFileSync(
  new URL("../x-photo-grid.user.js", import.meta.url),
  "utf8",
);

function runUserscript(window = {}) {
  vm.runInNewContext(script, { window });
  return window;
}

function stateWithFlags(defaultValue = true, userValue = true) {
  return {
    featureSwitch: {
      defaultConfig: {
        rweb_media_carousel_enabled: { value: defaultValue },
        unrelated_flag: { value: true },
      },
      user: {
        config: {
          rweb_media_carousel_enabled: { value: userValue },
        },
      },
    },
  };
}

test("runs at document-start in the page context on X and Twitter", () => {
  assert.match(script, /^\/\/ @match\s+https:\/\/x\.com\/\*/m);
  assert.match(script, /^\/\/ @match\s+https:\/\/twitter\.com\/\*/m);
  assert.match(script, /^\/\/ @run-at\s+document-start$/m);
  assert.match(script, /^\/\/ @sandbox\s+raw$/m);
  assert.match(script, /^\/\/ @inject-into\s+page$/m);
  assert.match(script, /^\/\/ @grant\s+none$/m);
});

test("disables the carousel flag when X assigns its initial state", () => {
  const window = runUserscript();
  const state = stateWithFlags();

  window.__INITIAL_STATE__ = state;

  assert.equal(
    state.featureSwitch.defaultConfig.rweb_media_carousel_enabled.value,
    false,
  );
  assert.equal(
    state.featureSwitch.user.config.rweb_media_carousel_enabled.value,
    false,
  );
  assert.equal(state.featureSwitch.defaultConfig.unrelated_flag.value, true);
});

test("patches an initial state that already exists", () => {
  const state = stateWithFlags();
  const window = runUserscript({ __INITIAL_STATE__: state });

  assert.equal(
    window.__INITIAL_STATE__.featureSwitch.defaultConfig
      .rweb_media_carousel_enabled.value,
    false,
  );
});

test("leaves states without the carousel flag usable", () => {
  const window = runUserscript();
  const state = { featureSwitch: { defaultConfig: {} } };

  assert.doesNotThrow(() => {
    window.__INITIAL_STATE__ = state;
  });
  assert.equal(window.__INITIAL_STATE__, state);
});

test("fails closed when the bootstrap property cannot be redefined", () => {
  const state = stateWithFlags();
  const window = {};
  Object.defineProperty(window, "__INITIAL_STATE__", {
    configurable: false,
    value: state,
  });

  assert.doesNotThrow(() => runUserscript(window));
  assert.equal(window.__INITIAL_STATE__, state);
  assert.equal(window.__X_PHOTO_GRID__, undefined);
});
