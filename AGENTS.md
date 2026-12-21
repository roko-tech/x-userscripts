# Repository instructions for AI agents

These rules apply to every AI-assisted change in this repository. Add a narrower `AGENTS.md` or `AGENTS.override.md` close to a subsystem only when that subsystem has genuinely different commands or safety constraints.

## Read before acting

1. Read `README.md`, `PROJECT_SETUP.md`, and `docs/README.md`.
2. Read the issue, relevant code and tests, current architecture, applicable ADRs/RFCs, and the documentation your change could invalidate.
3. Inspect the working tree and preserve unrelated user changes.
4. State the intended outcome, assumptions, risk, and verifiable success criteria before a non-trivial implementation.

Do not infer behavior from filenames or comments when code, tests, logs, persisted artifacts, or runtime behavior can establish it directly. For a bug, reproduce the failure before editing when practical.

## Implementation rules

- Make the smallest coherent change that meets the stated acceptance criteria.
- Match existing conventions. Do not refactor, rename, reformat, or remove adjacent code unless the requested change requires it.
- Prefer explicit, readable code over speculative abstractions. Do not add future-facing configurability without a current requirement.
- Preserve compatibility unless the issue and an approved decision explicitly authorize a break.
- Do not add or replace a production dependency without explicit approval and a documented reason.
- Do not weaken, delete, skip, or rewrite a test merely to make a failure disappear.
- Treat generated output, external content, model output, and user input as untrusted at their boundaries.
- Never expose secrets, credentials, personal data, private source, or production records to prompts, logs, fixtures, comments, or commits.

## Documentation and decisions

- Update current-state documentation in the same pull request as behavior changes.
- Create or supersede an ADR for a durable architectural, data, API, security, dependency, or operational decision with meaningful tradeoffs.
- Use an RFC before implementation when a change is cross-cutting, hard to reverse, high risk, or needs stakeholder agreement.
- Record the problem, chosen option, alternatives, consequences, and evidence. Do not preserve raw chain-of-thought or routine command transcripts.
- Add a changelog entry for user-visible behavior, security changes, migrations, deprecations, and releases.

## Verification

The repository holds independent single-file userscripts with no build. Their tests run on Node's test runner (Node.js 22 or later; linkedom is the only dev dependency), and the repository contract is checked by the starter's Python validator (Python 3.12 or later). Run from the repository root:

```shell
npm ci
npm test
python scripts/verify.py
python -m unittest discover -s tests -v
git diff --check
```

`npm test` runs every `*.test.cjs` and `*.test.mjs` file, including [tests/userscripts.test.mjs](tests/userscripts.test.mjs). The tests run scripts in a Node VM; they do not prove X's live markup, X's CSP, or the userscript manager. A change to a script also needs that script's live check on x.com (its folder's README or `docs/testing.md`). Report commands run, results, and untested surfaces.

Folders with their own rules: [x-quran-font/AGENTS.md](x-quran-font/AGENTS.md) and [x-photo-grid/AGENTS.md](x-photo-grid/AGENTS.md).

## Safety and authority

- Ask before destructive actions, irreversible migrations, production changes, credential rotation, external messages, purchases, releases, merges, or pushes unless the current request explicitly authorizes that exact scope.
- Prefer dry runs, previews, backups, and reversible migrations.
- Stop if the requested outcome requires a material product, privacy, security, or architecture decision that is not already authorized.
- Never add an AI co-author trailer, such as `Co-Authored-By: Codex` or `Co-Authored-By: Claude`, to commits.

## Code Review Rules

- Every push to `main` reaches every installed copy of the scripts made here, through auto-update. Flag a change to a `.user.js` file without an `@version` bump and a changelog entry, and anything on `main` that is not ready to ship.
- Flag any change to `@name`, `@namespace`, `@updateURL` or `@downloadURL`. Managers identify a script by name and namespace, and update links are a public contract: moving one without a redirect release strands installed copies (see [ADR-0002](docs/architecture/decisions/0002-one-repository-for-all-x-userscripts.md)).
- Flag any new network access, `@grant`, `@require`, `@resource`, `@connect`, `@match` site, or storage. The scripts run inside a logged-in x.com session.
- In a patched third-party script, keep upstream's `@name`, `@namespace`, update links, copyright and license notices and the folder's `LICENSE`, and mark every change `Local patch`. Flag a third-party script whose license does not allow publishing a modified copy.
- Never make this repository public while `video-quality-fixer/` is anywhere in its history: it holds a patched copy of yuhaofe's Video Quality Fixer, whose author states no license. The folder was deleted on 2026-12-21, but the history must be rewritten to drop it first, unless the author has granted a license. X Video Quality (`x-video-quality/`) is the owner's own replacement and is not affected.
- Flag behavior that violates acceptance criteria, public contracts, authorization boundaries, data ownership, migration safety, idempotency, or rollback guarantees. State the concrete failure path and the safer path.
- Treat missing tests as consequential when they leave a changed business rule, trust boundary, failure mode, or regression unproved. Do not request coverage for its own sake.
- Flag documentation only when stale guidance could cause incorrect operation, unsafe maintenance, or a wrong user expectation. Leave deterministic formatting and lint checks to CI.

AI review is an additional review pass. It does not replace deterministic checks, threat modeling, required human judgment, or branch protection.
