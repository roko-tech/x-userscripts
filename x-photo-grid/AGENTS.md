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

Run the narrowest relevant checks during development and the full affected suite before handoff. The complete local validation commands are:

```shell
node --check x-photo-grid.user.js
node --test tests/userscript.test.mjs
python scripts/verify.py
python -m unittest discover -s tests -v
git diff --check
```

There is no dependency installation or build step; the `.user.js` source is the distributable artifact. Report commands run, results, and untested surfaces. Do not claim that the VM-based tests prove userscript-manager injection, current X rendering, or native viewer behavior; those require the live smoke test in `docs/testing.md`.

## Safety and authority

- Ask before destructive actions, irreversible migrations, production changes, credential rotation, external messages, purchases, releases, merges, or pushes unless the current request explicitly authorizes that exact scope.
- Prefer dry runs, previews, backups, and reversible migrations.
- Stop if the requested outcome requires a material product, privacy, security, or architecture decision that is not already authorized.
- Never add a `Co-Authored-By: Codex` commit trailer.

## Code Review Rules

- Flag behavior that violates acceptance criteria, public contracts, authorization boundaries, data ownership, migration safety, idempotency, or rollback guarantees. State the concrete failure path and the safer path.
- Treat missing tests as consequential when they leave a changed business rule, trust boundary, failure mode, or regression unproved. Do not request coverage for its own sake.
- Flag documentation only when stale guidance could cause incorrect operation, unsafe maintenance, or a wrong user expectation. Leave deterministic formatting and lint checks to CI.
- Flag any new origin, userscript grant, network request, storage, telemetry, remote update URL, or dependency unless the change is explicitly required and the threat model is updated.
- Treat mutations beyond `rweb_media_carousel_enabled` as consequential scope expansion. Preserve X's native links/viewer and the fail-closed no-op behavior.

AI review is an additional review pass. It does not replace deterministic checks, threat modeling, required human judgment, or branch protection.
