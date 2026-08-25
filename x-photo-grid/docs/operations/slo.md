# Reliability target

X Photo Grid is a local best-effort compatibility userscript, not a hosted
service, so uptime and latency SLOs are not applicable.

Release readiness requires all automated checks to pass and a live browser
smoke test to confirm grid rendering and native viewer behavior on current X.
If X removes or renames the private feature, the acceptable degraded behavior
is a harmless no-op rather than a custom or partially broken gallery.

Compatibility is reviewed when a user reports a reproducible regression or
before publishing a new version. X availability and userscript-manager behavior
remain external dependencies outside this project's control.
