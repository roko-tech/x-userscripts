# Project setup checklist

Complete this checklist in the first pull request created from the template. Keep the file afterward as the auditable receipt of setup decisions; `scripts/verify.py` requires it.

## 1. Define the product

- [x] Replace the template description in `README.md` with the project name, purpose, users, and quick start. README lists the six scripts, install links and commands.
- [x] Complete [docs/product/brief.md](docs/product/brief.md), including measurable outcomes and explicit non-goals.
- [x] Name a product owner and technical owner. @rokogan for both.

## 2. Choose only the necessary technology

- [x] Record runtime, framework, database, deployment target, and important constraints. Plain userscripts run by a userscript manager; no server, database or deployment ([architecture](docs/architecture/overview.md)).
- [x] Capture consequential choices as ADRs; do not create ADRs for reversible local preferences. ADR-0002: one repository. Script decisions stay in their folders.
- [x] Add the minimum application skeleton needed for the first vertical slice. The six scripts, imported with their history or added with tests.
- [x] Update `.gitignore`, `.editorconfig`, and `.env.example` for the selected stack. `.serena/` ignored; `.env.example` says there is no configuration; the starter `.editorconfig` fits.
- [x] Choose and add an appropriate license before external distribution. Per folder (MIT, GPL-3.0); X Photo Grid, X Video Quality and the root have none selected.

## 3. Make commands truthful

- [x] Add reproducible setup, run, test, lint, type-check, build, and package commands. `npm ci`, `npm test`, validator; no build, lint or type step for plain userscripts.
- [x] Replace or extend the commands in `AGENTS.md`, `CONTRIBUTING.md`, and CI.
- [x] Pin direct dependencies and commit the ecosystem lockfile. linkedom 0.18.15 pinned; `package-lock.json` committed.
- [x] Configure Dependabot for each package ecosystem actually used. GitHub Actions and npm.

## 4. Design the system

- [x] Replace the generic context and container diagrams in [docs/architecture/overview.md](docs/architecture/overview.md).
- [x] Define module boundaries, dependency direction, data ownership, and external integrations.
- [x] Identify trust boundaries and complete [docs/security/threat-model.md](docs/security/threat-model.md).
- [x] Decide how configuration, secrets, logs, metrics, and errors are handled. None needed: no secrets, no telemetry; settings stay in the browser.

## 5. Establish quality evidence

- [x] Add one end-to-end vertical-slice acceptance test for the primary user outcome. Each script's tests run the real file against markup or responses taken from X.
- [x] Add fast unit/component tests around business rules and integration tests at real boundaries.
- [x] Add platform-specific or live-system checks where hermetic tests cannot prove behavior. Per-script live checks on x.com, documented in each folder.
- [x] Define test data, coverage expectations, and unacceptable regressions in [docs/testing.md](docs/testing.md).

## 6. Prepare operations

- [x] Define environments, deployment owner, release process, and rollback procedure. Release is a higher `@version` on `main` through a pull request ([runbook](docs/operations/runbook.md)).
- [x] Define service-level indicators/objectives and alert ownership. Not applicable: no service ([slo.md](docs/operations/slo.md)).
- [x] Configure backups where state exists and perform a measured restore rehearsal. Not applicable: no server-side state ([backup-restore.md](docs/operations/backup-restore.md)).
- [x] Remove example operational language that does not match the real system.

## 7. Configure GitHub

- [x] Replace or confirm `.github/CODEOWNERS` ownership. @rokogan.
- [x] Run `python scripts/github_settings.py --apply` to apply the label, merge, Actions, and Dependabot baseline, then set project-specific topics. Applied and read back; topics set.
- [ ] Enable branch rules from `.github/rulesets/main.json` or equivalent organization rules. Pending: needs a first CI run, which needs the repository public.
- [ ] Require the real CI checks and conversation resolution before merge. Pending, with the ruleset.
- [ ] Enable Dependabot alerts/updates and secret scanning or push protection when the plan supports them. Dependabot alerts and updates are on; secret scanning and push protection pending until public.
- [x] Restrict Actions permissions and environments to least privilege. Read-only token, GitHub-owned actions, SHA pinning required.
- [x] Connect optional AI review only after `AGENTS.md` contains project-specific review rules. Not connected; `AGENTS.md` has the review rules.

## 8. Protect users and data

- [x] Define the private security-reporting contact in `SECURITY.md`. Private vulnerability reporting, once enabled (see github-governance.md).
- [x] Classify collected data, retention, deletion, export, and audit requirements. The scripts collect nothing; local settings are described in the threat model.
- [x] Add authentication/authorization tests if identities or permissions exist. Not applicable: no identities or permissions.
- [x] Confirm that logs, telemetry, prompts, fixtures, and AI tools receive no unapproved sensitive data. Fixtures are trimmed public markup; history uses the GitHub noreply address; gitleaks found nothing.

## 9. Prove readiness

- [x] Run every documented local command from a clean checkout. Fresh clone of `d5d7cd5` on Windows: 58/58 tests, validator and unit tests pass.
- [ ] Verify CI on the supported operating systems. Pending: jobs refused while private (Actions billing).
- [ ] Exercise the primary workflow like a real user in the intended runtime. Pending: install from this repository and the update from each former repository, after going public.
- [x] Record known limitations and untested surfaces honestly. [testing.md](docs/testing.md#not-yet-checked) and each folder's README.
- [ ] Review [docs/release-checklist.md](docs/release-checklist.md) before the first release. Pending, before the redirect releases.
