# Architecture decision records

ADRs preserve why a consequential, durable choice was made. Use one for architecture boundaries, public contracts, data ownership, security posture, major dependencies, deployment topology, or another decision that future maintainers may otherwise undo without understanding the tradeoff.

Do not create ADRs for routine implementation details or easily reversible preferences.

## Workflow

1. Copy the repository's [ADR template](../../../../docs/architecture/decisions/0000-template.md) to the next four-digit number and a short lowercase slug.
2. Set status to `Proposed` while discussion is active.
3. Record the decision only after it is accepted; link the issue/RFC and evidence.
4. If the choice changes, add a new ADR and mark the old one `Superseded by ADR-NNNN`.

## Index

| ADR | Status | Decision |
| --- | --- | --- |
| [0001](0001-use-native-feature-flag.md) | Superseded by ADR-0002 | Use X's native photo-grid feature flag |
| [0002](0002-preserve-flag-across-settings-refreshes.md) | Superseded by ADR-0003 | Preserve the flag across X settings refreshes |
| [0003](0003-style-x-carousel-as-grid.md) | Accepted | Style X's photo carousel as a grid with CSS |
