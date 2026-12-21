# Operations runbook

- Owner: `@rokogan`
- Runtime: each user's desktop browser

There is no hosted service or production environment.

## Install or update

Install from the script's raw link on `main`, then reload X. Installed copies
update from `main` at the manager's next check. Release a change as the
[repository runbook](../../../docs/operations/runbook.md) describes, after the
live check in [testing](../testing.md).

## Health check

Open a post with two to four photos. Healthy behavior is the classic grid, and
a click on any photo opens X's viewer on that photo. In the browser's developer
tools, `document.getElementById("x-photo-grid")` returns the script's
stylesheet.

## Rollback

Disable or remove X Photo Grid in the userscript manager and reload all X tabs.
X then shows its carousel. There is no data migration or restore step.

## Common failures

- **Carousel remains and the stylesheet is missing:** the script did not run.
  Check that it is enabled for `x.com`, then reload.
- **Carousel remains and the stylesheet is present:** X changed its carousel
  markup. Compare it with the shape in the
  [overview](../architecture/overview.md) and update the selectors and test
  markup together.
- **Clicking a photo opens the post instead of the viewer:** something now
  covers the photo link. Find the element at the click point and keep the
  rules from sizing it.

Never include cookies, tokens, private-post content, or account exports in an
issue.
