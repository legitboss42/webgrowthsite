import assert from "node:assert/strict";
import test from "node:test";
import { addTrailingSlash } from "./fix-internal-link-slashes.mjs";

test("adds a trailing slash to internal page links", () => {
  assert.equal(addTrailingSlash("[a](/blog/x)"), "[a](/blog/x/)");
});

test("leaves links that already end in a slash", () => {
  assert.equal(addTrailingSlash("[a](/blog/x/)"), "[a](/blog/x/)");
});

test("keeps anchors and query strings after the slash", () => {
  assert.equal(addTrailingSlash("[a](/blog/x#a)"), "[a](/blog/x/#a)");
  assert.equal(addTrailingSlash("[a](/blog/x?y=1)"), "[a](/blog/x/?y=1)");
});

test("leaves external links, asset paths and the root alone", () => {
  assert.equal(addTrailingSlash("[a](https://a.com/x)"), "[a](https://a.com/x)");
  assert.equal(addTrailingSlash("![i](/images/a.png)"), "![i](/images/a.png)");
  assert.equal(addTrailingSlash("[h](/)"), "[h](/)");
});
