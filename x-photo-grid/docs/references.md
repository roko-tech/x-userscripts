# Research references

## X layout compatibility

- [X Media Grid Restore source](https://github.com/QuantumDeus/x-media-grid-restore) — current independent evidence that X's August 2026 media changes are controlled at bootstrap by `rweb_media_carousel_enabled`; this project changes only that flag for multi-photo posts.
- [Current multi-photo carousel report](https://www.reddit.com/r/Twitter/comments/1vlugpd/xtwitter_changed_the_4image_layout_from_the_clean/) — user-visible evidence of the two-to-four-photo grid regression. Reddit is secondary evidence; live browser inspection remains the release check.

These primary or canonical sources informed the starter. Links were reviewed on 2026-08-20; re-check versioned standards and platform capabilities when making a consequential decision.

## Architecture and documentation

- [C4 model](https://c4model.com/) — layered system diagrams and audience-appropriate abstraction.
- [Documenting architecture decisions](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions) — the original lightweight ADR approach.
- [Diátaxis](https://diataxis.fr/) — separating tutorials, how-to guides, reference, and explanation by user need.

## Delivery and GitHub

- [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow) — branch-based collaboration around pull requests.
- [About repository rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) — enforceable branch/tag governance and plan availability.
- [Secure use of GitHub Actions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions) — least privilege, third-party action pinning, and untrusted input guidance.
- [Workflow permission syntax](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#permissions) — explicit `GITHUB_TOKEN` permissions.
- [Dependabot configuration](https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference) — supported update configuration.

## Security and reliability

- [NIST Secure Software Development Framework](https://csrc.nist.gov/pubs/sp/800/218/final) — organization-level secure development practices.
- [OWASP Application Security Verification Standard](https://owasp.org/www-project-application-security-verification-standard/) — testable application-security requirements.
- [OWASP Software Assurance Maturity Model](https://owaspsamm.org/) — risk-based secure development improvement.
- [Google SRE: Implementing SLOs](https://sre.google/workbook/implementing-slos/) — user-centered service indicators, objectives, and error budgets.
- [DORA metrics](https://dora.dev/guides/dora-metrics/) — delivery and operational performance measures used as improvement signals.

## AI-assisted engineering

- [OpenAI: Custom instructions with AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md) — layered repository guidance and discovery.
- [OpenAI: Review GitHub pull requests with Codex](https://learn.chatgpt.com/docs/third-party/github) — repository-specific review rules and the boundary between AI review and deterministic controls.
