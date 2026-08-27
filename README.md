# apollo-harness-e2e

A deliberately small billing-pricing library used as the fixture for an
end-to-end test of the **Apollo SDLC Suite** — the twelve label-driven agent
roles that carry a GitHub issue from triage to a pull request waiting on a
human.

This repository exists to be worked on by agents. It is not a product.

## What is being tested

The suite is event-driven: every role is triggered by a GitHub webhook
delivery, does one job, removes the label that triggered it, and applies the
label that triggers the next role. No role merges anything — the path ends at
a human.

```
issues.opened
  └─ Triage ─ Feasibility ─┬─ Implementation planning ─┐
                           └─ QA planning ─────────────┴─ Engineer
     Engineer ─ Validation ─ Pull request ─┬─ Code review ────┐
                                           ├─ Security review ┼─ Rework (≤3) ─ human gate
                                           └─ QA review ──────┘
```

## Layout

| Path | What it is |
| --- | --- |
| `src/pricing.ts` | The module under change. Integer minor units, no floats across boundaries. |
| `src/pricing.test.ts` | The existing suite. Agents must keep it green. |
| `docs/feature-contract.md` | The feature-contract format issues in this repo are written in. |
| `AGENTS.md` | What an agent must know before editing this repository. |

## Running it

```bash
npm install
npm test
npm run typecheck
```
