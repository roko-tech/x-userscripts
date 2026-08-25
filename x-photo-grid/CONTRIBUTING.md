# Contributing

Keep X Photo Grid as a single-purpose userscript. Changes should start from a
reproducible X layout problem and should preserve native X behavior wherever
possible.

Do not add DOM reconstruction, settings, dependencies, telemetry, or adjacent X
customizations without a concrete requirement and an accepted architecture
decision. Never commit account data, screenshots containing private content,
cookies, tokens, or browser profiles.

Use concise commit subjects with a detailed body covering what changed, why,
user impact, and validation. Do not add Codex co-author trailers.

## Local validation

```powershell
node --check x-photo-grid.user.js
node --test tests/userscript.test.mjs
python scripts/verify.py
python -m unittest discover -s tests -v
git diff --check
```

For a release, also install the exact reviewed file in a supported userscript
manager, fully reload X, and verify a current multi-photo post and its photo
viewer. Hermetic tests do not replace that live check.
