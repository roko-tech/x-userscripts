# Operations runbook

- Owner: @rokogan
- Last reviewed: 2026-12-21

These are client-side userscripts. There is no service, deployment, monitoring or on-call. "Releasing" means putting a higher `@version` on `main`.

## Release a script

1. On a branch, change the script, bump its `@version`, and add an entry to its folder's `CHANGELOG.md`.
2. Run the commands in [testing.md](../testing.md) and the script's live check.
3. Open a pull request. After both CI checks pass, squash-merge it into `main`.
4. Installed copies update at the manager's next check. To update now, open the script's raw link and click **Reinstall**, or use the manager's update check.

## Roll back

Auto-update only installs a higher `@version`, so a rollback is a new release: restore the previous file, bump `@version` above the bad one, and ship it through a pull request.

```shell
git show <good-commit>:<folder>/<file>.user.js > <folder>/<file>.user.js
```

For immediate relief, disable the script in the userscript manager.

## Patched third-party scripts

When upstream releases a version above the patched one, managers replace the patched copy through its Greasy Fork update link. Then check upstream's version on x.com. If it works, mark the folder's README as superseded, or remove the folder in a pull request.

## Move a script's update link

Installed copies follow `@updateURL` only from a version they install. To move a script:

1. Publish the script at the new location with a higher `@version` and the new links.
2. Publish the identical file at the old location, so installed copies pick up the new links.
3. Confirm an installed copy now shows the new update URL, and receives a later version from the new location.
4. Only then archive or delete the old location. An archived repository can't take a fix.

## Diagnose

| Symptom | Check |
| --- | --- |
| A script stopped working after an X change | Disable the others, reproduce, then follow that folder's runbook or README. Compare X's current markup with the test fixtures |
| An installed copy does not update | In the manager, check the script's update URL and that **Allow update** is on. Compare its `@version` with the file on `main` |
| Two copies of one script | `@name` or `@namespace` changed between versions. Remove the older copy |
