#!/usr/bin/env node
// poorman — Claude Code UserPromptSubmit hook. Re-asserts the mode on EVERY prompt with a short
// reminder, so it stays salient across long sessions instead of fading after the one SessionStart
// injection (the gap that let the model drift verbose). Mirrors caveman's mode-tracker.
const reminder =
  "POORMAN MODE ACTIVE (full). Talk lean: answer first, terse, no preamble/recaps/tables unless " +
  "asked, answer ONLY what's asked then stop — no unsolicited tangents or offers. Build lean: " +
  "YAGNI ladder, shortest diff. Verify before claiming done. Security/validation never cut.";

process.stdout.write(
  JSON.stringify({
    hookSpecificOutput: { hookEventName: "UserPromptSubmit", additionalContext: reminder },
  })
);
