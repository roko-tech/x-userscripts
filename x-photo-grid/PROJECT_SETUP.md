# Project setup receipt

Completed for the initial X Photo Grid implementation on 2026-08-25.

## Product and ownership

- [x] README and product brief define the userscript, users, outcome, scope,
  acceptance criteria, and known limitations.
- [x] Product owner is `roko-tech`; technical and security owner is `@rokogan`.

## Technology and architecture

- [x] Runtime is a dependency-free JavaScript userscript in a desktop browser;
  there is no framework, database, service, environment, or build step.
- [x] The only artifact is `x-photo-grid.user.js`; Node.js and Python are
  development-only validation runtimes.
- [x] Architecture, trust boundary, and the native-feature-flag decision are
  documented.
- [x] No configuration, secrets, logs, telemetry, or owned state exist.
- [x] No license was added because the repository is private and external
  distribution has not been authorized.

## Quality and operations

- [x] Node syntax and built-in tests cover metadata, both flag locations,
  unrelated flags, pre-existing state, missing state, and fail-closed behavior.
- [x] Python repository-contract checks remain enabled on Linux and Windows.
- [x] A live signed-in X page was inspected and confirmed to use a ScrollSnap
  carousel for a current two-photo post. Persistent script installation and the
  post-install visual smoke test remain a release-time manual check.
- [x] Deployment is local userscript installation; rollback is disabling or
  removing the script and reloading X.
- [x] SLOs, backups, authentication, authorization, and data migration are
  explicitly not applicable because there is no service or owned state.

## GitHub

- [x] Repository is private with Issues enabled and Projects/Wiki disabled.
- [x] Squash-only merging, update branches, delete-on-merge, read-only workflow
  permissions, GitHub-owned Actions, SHA pinning, labels, topics, and Dependabot
  security settings are configured and read back.
- [x] CODEOWNERS routes all changes to `@rokogan`.
- [x] The import-ready main ruleset remains in the repository. After successful
  CI, import returned HTTP 403: `Upgrade to GitHub Pro or make this repository
  public to enable this feature.` Main is therefore not ruleset-protected.
  Secret scanning and push
  protection returned HTTP 422 because they are unavailable for this private
  repository; private vulnerability reporting returned HTTP 404. Private
  visibility was preserved, and both are release blockers before any external
  distribution.

## Readiness

- [x] All documented local validation commands pass.
- [x] CI is required to pass for the exact initial commit before delivery.
- [x] The user guide explains install, expected result, rollback,
  troubleshooting, privacy, and limitations.
