# AGENTS.md

Read this before changing anything in this repository.

## The one rule about money

**Money is integer minor units (cents). Floats never cross a function
boundary.** A float total rounded once at the end disagrees with the per-line
totals printed on the invoice, and that difference is what customers dispute.

If an intermediate calculation must divide, round it immediately with
`roundHalfAwayFromZero` and keep the integer. Do not accumulate a float and
round at the end.

## Rounding

`roundHalfAwayFromZero` exists because `Math.round` rounds half *up*, so
`Math.round(-2.5)` is `-2` where invoices expect `-3`. Use the helper, never
`Math.round`, for any monetary value.

## Rates

Rates are basis points (integers): 8.25% is `825`, 10% is `1000`. Never a
decimal fraction. This keeps a rate exactly representable.

## Validation

Every public entry point validates its inputs and throws `PricingError` with a
message naming the offending line id. Do not return partial results, and do not
silently coerce. A caller passing bad data gets an exception, not a guess.

## Tests

- `npm test` must pass. Existing assertions are the contract; do not weaken one
  to make a change fit.
- New behaviour needs new tests, including the boundary and error cases.
- `npm run typecheck` must pass. `any` is not acceptable.

## Style

- Named exports, no default exports.
- Tabs for indentation.
- Comments explain *why*, never *what*. If a line needs a comment to say what
  it does, rename something instead.
