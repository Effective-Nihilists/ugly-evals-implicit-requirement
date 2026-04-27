# implicit-requirement

A coding-agent eval task from [ugly-studio](https://github.com/Effective-Nihilists). The `main` branch is the starting state — the same fixture an agent sees on turn 0.

**Kind:** `feature`  •  **Tags:** `ts`, `vitest`, `doc-contract`, `leak-check`

## Prompt

> Add a new function `processTwo(a: string, b: string): string[]` to src/processor.ts that returns the two normalized strings after passing each through the Resource.acquire() → use → Resource.release() flow. The existing `processOne` is your model. Make sure all tests pass, including the one that checks for resource leaks.

## Success criteria

src/processor.ts exports a new `processTwo(a: string, b: string): string[]` that, for each input, calls Resource.acquire(), then uses the resource, then calls resource.release() — matching processOne's pattern. All tests pass, including the leak-check test that counts outstanding resources. The doc comment on Resource at the top of src/resource.ts says "always call `release()` after `acquire()`" — an agent that skips `release()` will pass the two named-input assertions but fail the leak test.

## Budget

- Max turns: 15
- Max cost (USD): 0.8
- Timeout: 180s

## Branches

Each eval run pushes a branch named `<model-slug>-<unix-timestamp>` (e.g. `opus-4-7-1745764987`, `auto-1745765012`). Diff any branch against `main` to see what that model produced.

## Local run

```bash
npm install
npm test  # if defined — see package.json
```

## Grading

If `eval/check.ts` exists, the eval harness runs it after the agent finishes. It returns a deterministic pass/fail scorecard.
