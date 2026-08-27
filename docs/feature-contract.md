# Feature contract format

Every issue in this repository is written as a feature contract: a
human-readable intent, then Gherkin scenarios that are precise enough to
generate a test plan from without asking a follow-up question.

The two halves are not redundant. The prose is what a reviewer reads to decide
whether we should build this at all; the Gherkin is what QA planning turns into
a test plan and what an engineer implements against.

## Template

```
## Intent
One paragraph. Who wants this, and what goes wrong today without it.

## Out of scope
The adjacent things this deliberately does not do, so nobody has to guess.

## Scenarios

Feature: <name>

  Scenario: <the ordinary case>
    Given <starting state>
    When <the action>
    Then <the observable outcome>

  Scenario: <the boundary>
    ...

  Scenario: <the error>
    ...

## Acceptance
- [ ] Every scenario above has a test.
- [ ] `npm test` and `npm run typecheck` pass.
- [ ] No float crosses a function boundary (see AGENTS.md).
```

## Tiers

| Tier | When | Depth expected |
| --- | --- | --- |
| 1 | Changes a money calculation or a public type | Full contract, every boundary and error scenario enumerated |
| 2 | Adds behaviour behind an existing type | Intent, out-of-scope, happy path plus each error |
| 3 | Docs, tests, internal rename | Intent only |
