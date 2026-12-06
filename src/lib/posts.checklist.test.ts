import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { checklistFileExists, getPosts } from "./posts";

const checklistDir = path.join(process.cwd(), "public/resources/checklists");

test("checklistFileExists is true for a slug that has a .txt file", () => {
  const file = fs.readdirSync(checklistDir).find((name) => name.endsWith(".txt"));
  assert.ok(file, "expected at least one checklist file");
  assert.equal(checklistFileExists(file.replace(/\.txt$/, "")), true);
});

test("checklistFileExists is false for a slug without a .txt file", () => {
  assert.equal(checklistFileExists("this-post-has-no-checklist-file"), false);
});

test("no post advertises a checklist whose file is missing", () => {
  for (const post of getPosts()) {
    if (post.checklistAvailable) {
      assert.ok(fs.existsSync(path.join(checklistDir, `${post.slug}.txt`)), `${post.slug} flagged but file missing`);
    }
  }
});
