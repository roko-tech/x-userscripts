# GitHub governance

## Repository defaults

- Create new repositories private unless an explicit release decision says otherwise.
- Keep `main` releasable and use short-lived branches with pull requests.
- Prefer squash merge so the default branch receives one reviewed, descriptive commit per pull request. Delete merged branches.
- Keep Issues enabled for work and decisions; do not use chat as the only specification.
- Assign the narrowest repository, Actions, environment, and bot permissions that work.

## Issues, labels, and ownership

The repository includes forms for bugs, features, and architecture/RFC proposals. Create these labels before use:

- `type: bug`, `type: feature`, `type: architecture`;
- `status: triage`, `status: blocked`;
- `priority: p0`, `priority: p1`, `priority: p2`, `priority: p3`;
- `risk: high`.

Replace `.github/CODEOWNERS` with real accountable owners. Code ownership improves routing; it becomes an approval gate only when the branch/ruleset requires code-owner review.

## Default-branch rules

The desired baseline is encoded in `.github/rulesets/main.json`:

- block deletion and force pushes;
- require pull requests and resolved review conversations;
- require both Linux and Windows validation checks on an up-to-date branch.

Apply it after the first CI run so check names exist:

```shell
gh api --method POST repos/OWNER/REPOSITORY/rulesets --input .github/rulesets/main.json
```

Ruleset availability for private repositories depends on the GitHub organization plan. If GitHub rejects it, do not claim `main` is protected: use an available organization rule, upgrade the plan, or document the temporary manual merge control and owner.

For multi-maintainer projects, increase required approvals to at least one and require code-owner review for sensitive paths. Avoid configurations that make a solo repository impossible to maintain; use explicit admin bypass with audit when necessary.

## Continuous integration and Actions security

- Required CI must run on pull requests and `main`, with stable names and a timeout.
- Set workflow/token permissions to read-only by default and grant writes only at the job that needs them.
- Pin third-party actions to full 40-character commit SHAs and annotate the reviewed release tag.
- Use hosted/ephemeral runners for untrusted changes. Treat self-hosted runners as persistent sensitive infrastructure.
- Do not run fork-controlled code with repository secrets or a write token. Avoid `pull_request_target` for build/test workflows.
- Protect deployment environments with scoped secrets, reviewers, and branch/tag policies.
- Validate the exact artifact that is released; use provenance/attestations where supply-chain risk warrants them.

Dependabot is initially configured for GitHub Actions. Add each selected package ecosystem and review lockfile updates through normal CI.

## Security settings

Enable Dependabot alerts and security updates. Enable secret scanning and push protection when the plan supports them. Configure private vulnerability reporting before public release. Review repository access, deploy keys, webhooks, installed GitHub Apps, Actions allowlists, and stale credentials periodically.

## AI review

Optional Codex review can be enabled in Codex settings after the repository is connected. Root and nested `AGENTS.md` review rules should cover repository-specific consequential risks; deterministic checks stay in CI. Automatic AI review is not a required approval and cannot replace branch rules or human accountability.

## Configuration readback

After changing settings, read them back rather than trusting a successful command:

```shell
gh repo view OWNER/REPOSITORY --json nameWithOwner,isPrivate,isTemplate,defaultBranchRef,mergeCommitAllowed,rebaseMergeAllowed,squashMergeAllowed,deleteBranchOnMerge
gh api repos/OWNER/REPOSITORY/rulesets
gh api repos/OWNER/REPOSITORY/actions/permissions/workflow
gh run list --repo OWNER/REPOSITORY --workflow ci.yml
```

## Current repository readback

Verified on 2026-08-25 for `roko-tech/x-photo-grid`:

- visibility is private; Issues are enabled; Projects and Wiki are disabled;
- squash merge is enabled, merge commits and rebases are disabled, and update
  branches/delete-on-merge are enabled;
- Actions allow only GitHub-owned actions, require full commit SHA pins, and
  use read-only default workflow permissions;
- Dependabot vulnerability alerts and automatic security fixes are enabled;
- the focused labels and userscript topics in this document are configured;
  and
- CI passed on both Ubuntu and Windows for commit
  `de6047cdbd498db094dfebaccb433f852a22f0ba` before ruleset import.

GitHub rejected the ruleset import with HTTP 403: `Upgrade to GitHub Pro or
make this repository public to enable this feature.` Main is not protected by a
server-side ruleset. The import-ready file remains at `.github/rulesets/main.json`.
Private visibility was preserved; no plan purchase or privacy reduction was
attempted.

GitHub also rejected secret scanning/push protection with HTTP 422:
`Secret scanning is not available for this repository.` The private
vulnerability-reporting endpoint returned HTTP 404 for the private repository.
Dependabot protections remain enabled, and external distribution is blocked
until a monitored private reporting path and an appropriate secret-scanning
control are available.
