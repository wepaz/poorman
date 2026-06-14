const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "skills", "poorman", "SKILL.md");
// Generic AGENTS.md include — drop into any agent that reads an AGENTS.md / system prompt.
const SNIPPET = path.join(ROOT, "agents", "poorman.md");

// Strip a leading YAML frontmatter block, return the markdown body.
function bodyOf(md) {
  const m = md.match(/^---\n[\s\S]*?\n---\n([\s\S]*)$/);
  return m ? m[1] : md;
}

function build() {
  const body = bodyOf(fs.readFileSync(SRC, "utf8"));
  fs.mkdirSync(path.dirname(SNIPPET), { recursive: true });
  fs.writeFileSync(SNIPPET, body);
  return body;
}

function check() {
  const want = bodyOf(fs.readFileSync(SRC, "utf8"));
  const have = fs.existsSync(SNIPPET) ? fs.readFileSync(SNIPPET, "utf8") : "";
  if (want !== have) {
    console.error("poorman: agents/poorman.md is stale — run `node scripts/build.js`");
    process.exit(1);
  }
}

if (require.main === module) {
  process.argv.includes("--check") ? check() : build();
}

module.exports = { bodyOf, build, check };
