# Security policy

## Supported versions

Only the current version of each script on `main` receives fixes. For the patched third-party copies, security problems in upstream code belong with their upstream authors (links in each folder's README).

## Report a vulnerability

Do not open a public issue containing vulnerability details, credentials, private data, or an exploit. Use GitHub's private vulnerability reporting (**Security** tab, **Report a vulnerability**). The single maintainer, @rokogan, aims to acknowledge within a week.

Include the script and version, the browser and userscript manager, reproduction steps, impact, and any safe proof of concept. Do not access data that is not yours.

## Maintainer response

Validate the report, fix it with a regression test where practical, release a version with a higher `@version` so installed copies update, and credit the reporter if requested.

See the [threat model](docs/security/threat-model.md) and [secure development guide](docs/security/secure-development.md).
