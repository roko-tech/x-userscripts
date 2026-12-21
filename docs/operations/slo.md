# Service-level objectives

- Status: Not applicable
- Owner: @rokogan

There is no service to measure, and the scripts send no telemetry. Quality is checked by CI and by each script's live check before release ([testing.md](../testing.md)). When X breaks a script, the acceptable failure is a harmless no-op, and the target is a fix released with a test that reproduces the break.
