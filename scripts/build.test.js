const { test } = require("node:test");
const assert = require("node:assert");
const { bodyOf } = require("./build.js");

test("bodyOf strips YAML frontmatter, keeps the markdown body", () => {
  const md = "---\nname: poorman\n---\n# poorman\nDo it lean.\n";
  assert.strictEqual(bodyOf(md), "# poorman\nDo it lean.\n");
});

test("bodyOf is a no-op when there is no frontmatter", () => {
  assert.strictEqual(bodyOf("# x\n"), "# x\n");
});
