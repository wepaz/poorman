#!/usr/bin/env node
// poorman — Claude Code SessionStart hook. Emits the poorman ruleset as session context every
// session, so the mode is always on. Reads SKILL.md (the source of truth) at runtime.
const fs = require("fs");
const path = require("path");

const SKILL = path.join(__dirname, "..", "skills", "poorman", "SKILL.md");

let body =
  "Minimal everything: terse output, the YAGNI ladder for code, never cut security or " +
  'verification. Levels lite/full/ultra (default full). Off: "stop poorman".';
try {
  const md = fs.readFileSync(SKILL, "utf8");
  const m = md.match(/^---\n[\s\S]*?\n---\n([\s\S]*)$/);
  body = m ? m[1] : md;
} catch (e) {
  /* fall back to the inline summary above */
}

const ctx = "POORMAN MODE ACTIVE (full).\n\n" + body;
process.stdout.write(
  JSON.stringify({ hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: ctx } })
);
