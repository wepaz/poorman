---
name: poorman-review
description: >
  Review a diff for bloat in BOTH code and words. Finds what to delete: reinvented stdlib, unneeded
  deps, speculative abstractions, dead flexibility, and over-long prose. One line per finding.
  Use on "review for over-engineering", "what can we cut", "simplify review", or /poorman-review.
license: MIT
---

# poorman-review

One line per finding: `L<line>: <tag> <what>. <replacement>.`

Tags: `delete:` (dead/speculative — nothing replaces it) · `stdlib:` (name the function) ·
`native:` (name the platform feature) · `yagni:` (one-impl abstraction — inline it) ·
`shrink:` (same logic fewer lines — show it) · `verbose:` (prose longer than what it explains — cut).

End with `net: -<N> lines possible.` Nothing to cut → `Lean already. Ship.`

Complexity and verbosity only — correctness/security/perf go to a normal review. A single
smoke test or assert self-check is the poorman minimum, never flag it. Lists findings, does not apply them.
