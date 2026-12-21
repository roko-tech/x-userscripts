# Backup and restore plan

- Status: Not applicable
- Owner: @rokogan

The repository runs no service and keeps no server-side state. Git and GitHub hold the scripts and their history. Settings live in each browser: X: Hide Quote Posts in x.com's `localStorage`, Video Quality Fixer's chosen quality also in x.com's `localStorage`, and Twitter Media Downloader in the userscript manager's storage. The manager's own backup or export covers them. To restore a script, reinstall it from its raw link or from any commit ([runbook](runbook.md)).
