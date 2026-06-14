# poorman

**Minimal everything** — fewest words, least code, lightest runtime — verified, secure, disciplined.
An always-on lean mode for coding agents. The best word is the one not typed; the best code is the
code never written.

## Three pillars

1. **Talk lean** — terse, no filler, keep all technical substance (names, paths, numbers, code stay exact).
2. **Build lean** — the YAGNI ladder: skip it → stdlib → native feature → existing dep → one line → minimum code.
3. **Disciplined** — verify before claiming done, weight-match the runtime, write it clean when you write it, and **never** cut security, validation, or error handling.

Levels: `lite` / `full` / `ultra` (default `full`). Off: `stop poorman` / `normal mode`.

## Install

### Claude Code

poorman ships as a skill plus two hooks (always-on activation + a per-turn reminder that keeps the
mode salient on long sessions — without it the model drifts verbose).

1. Copy the skills into your skills directory:

   ```bash
   cp -r skills/* ~/.claude/skills/
   ```

2. Wire the hooks in `~/.claude/settings.json` (point the paths at where you cloned this repo):

   ```json
   {
     "hooks": {
       "SessionStart":     [{ "hooks": [{ "type": "command", "command": "node /path/to/poorman/hooks/poorman-activate.js" }] }],
       "UserPromptSubmit": [{ "hooks": [{ "type": "command", "command": "node /path/to/poorman/hooks/poorman-mode-tracker.js" }] }]
     }
   }
   ```

   Optional statusline badge: `hooks/poorman-statusline.sh`.

The `SessionStart` hook injects the full ruleset each session; the `UserPromptSubmit` hook re-asserts
a short reminder every turn. Both read `skills/poorman/SKILL.md` at runtime, so editing that one file
changes the behavior everywhere.

### Any other agent (Cursor, Codex, AGENTS.md, system prompts)

The ruleset is plain Markdown. Generate a portable include and append it to your agent's instruction
file:

```bash
node scripts/build.js          # writes agents/poorman.md from the skill
cat agents/poorman.md >> AGENTS.md
```

## Source of truth

The entire ruleset lives in one file: **`skills/poorman/SKILL.md`**. Everything else is generated or
points at it. Edit it, then regenerate the portable snippet:

```bash
node scripts/build.js          # regenerate agents/poorman.md
node scripts/build.js --check  # fail if the snippet is stale (CI guard)
node --test                    # run tests
```

## Layout

| Path | What |
|---|---|
| `skills/poorman/SKILL.md` | The ruleset — the single source of truth |
| `skills/poorman-help/`, `skills/poorman-review/` | Companion skills (explain the mode / review under it) |
| `hooks/` | Claude Code SessionStart activation, per-turn reminder, statusline badge |
| `scripts/build.js` | Generate the portable `agents/poorman.md` snippet + drift check |
| `agents/poorman.md` | Generated portable AGENTS.md include |

## License

MIT — see [LICENSE](LICENSE).
