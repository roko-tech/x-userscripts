# Product brief

- Status: Current
- Product owner: @rokogan
- Technical owner: @rokogan
- Last reviewed: 2026-12-21

## Problem

X changes its site without notice, and each change can break the userscripts the owner relies on. X's December 2026 redesign broke four of them at once. Before this repository, the owner's own scripts sat in three separate repositories, each with its own copy of the project scaffolding. The fixes to two third-party scripts existed only as loose local files, without tests or history.

## Users and stakeholders

| Group | Need | Risk if unmet |
| --- | --- | --- |
| The owner, using X daily in Brave with Violentmonkey | Scripts that keep working, update themselves, and can be fixed quickly after X changes | Broken features until each script is fixed separately |
| Anyone installing a script from its raw link | A one-click install that updates itself | Stale copies |

## Outcome

One repository where every X userscript the owner maintains or patches can be installed with one click and updates itself. Each has tests and docs, and one CI run checks them all.

## Success measures

| Measure | Target |
| --- | --- |
| Tests | Every script's tests pass in CI on Ubuntu and Windows for each commit on `main` |
| Updates | Installed copies of the owner's scripts receive versions published here, including the first one after the move |
| Recovery after an X change | A broken script is confirmed live, fixed with a test that reproduces the break, and released |

## Scope

- In scope: the owner's X userscripts, and minimal patches to third-party X userscripts. A patch whose upstream has no license is kept only while the repository is private.
- Non-goals: a build system or shared library between scripts, publishing to Greasy Fork, long-lived forks of third-party scripts (upstream fixes take over), and support for X's mobile apps.

## Constraints

- Scripts run inside a logged-in x.com session, so they must not send or store anything beyond what each script documents.
- Raw install links work for anonymous managers only while the repository is public.
- On the GitHub Free plan, private repositories get neither branch rulesets nor Actions minutes for this organization.
