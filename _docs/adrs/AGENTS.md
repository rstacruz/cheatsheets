# ADR authoring

Write an ADR to explain a decision that a future reader cannot infer from the diff. Most of the document should be context and rationale, not a record of what was changed.

- Lead with the problem and constraints. State the decision in one short paragraph under `## Decision`.
- Use `## Context`, `## Decision`, `## Rationale`, `## Alternatives` and `## History`.
- Keep implementation detail out: no file lists, config keys, commands or step-by-step solution notes. Link to the PR or plan if a reader needs those.
- Do not reference unmerged branches, competing PRs or another ADR with the same number. An ADR must stand on its own.
- Give each rationale bullet a reason that would be lost otherwise. Alternatives name what would break, not just what was rejected.
- Keep `Status` to one line: `Accepted — YYYY-MM-DD` (or `Proposed — YYYY-MM-DD` before acceptance).
