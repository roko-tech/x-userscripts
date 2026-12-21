# Testing strategy

The main regression risk is changing the wrong X feature or breaking bootstrap
when X changes its private state shape.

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

Node's standard-library suite executes the distributable userscript in isolated
page-like contexts. It proves the required Tampermonkey and Violentmonkey
page-context metadata, both known bootstrap flag locations, settings-refresh
handling, unrelated endpoint and flag preservation, malformed-response safety,
pre-existing and later-assigned state, missing configuration tolerance, and
failure safety for a non-configurable bootstrap property.

Python checks repository structure, links, text hygiene, workflow action pins,
ADR naming, and the import-ready ruleset. CI runs the same checks on current
GitHub-hosted Linux and Windows runners.

## Live release smoke

Before release, install the exact reviewed `x-photo-grid.user.js` in a supported
Violentmonkey or Tampermonkey version and fully reload X. Verify:

1. a current two-photo post is split side by side;
2. a three-photo post uses one large tile and two stacked tiles;
3. a four-photo post uses a 2x2 grid;
4. every photo opens in X's native viewer and Back returns correctly;
5. a single-photo post and profile Media tab remain unchanged; and
6. the grid remains after X performs a feature-switch refresh in a long-running
   tab; and
7. disabling the userscript and reloading restores X's standard layout.

Use public or synthetic content and avoid capturing account-private data. The
automated suite does not prove current X DOM, userscript-manager injection,
browser compatibility, or native viewer behavior.
