# Backup and restore

No runtime data, configuration, credentials, or user state is owned by X Photo
Grid, so backups, RPO, RTO, and restore rehearsals are not applicable.

The private Git repository is the source of truth for reviewed versions. User
rollback is disabling or removing the installed script and reloading X. A
source recovery is valid when the checked-out userscript matches the intended
Git commit and the automated validation suite passes.
