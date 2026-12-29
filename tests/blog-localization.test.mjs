import assert from "node:assert/strict";
import test from "node:test";
import { blogEntries, formatBlogDate, getBlogPath, getLocalizedBlogCopy } from "../lib/blogEntries.js";

test("each journal article has complete, separate Arabic and English copy", () => {
  assert.ok(blogEntries.length > 0);
  for (const entry of blogEntries) {
    const ar = getLocalizedBlogCopy(entry, "ar");
    const en = getLocalizedBlogCopy(entry, "en");
    assert.equal(ar.locale, "ar");
    assert.equal(en.locale, "en");
    assert.equal(en.reviewStatus, "draft");
    assert.equal(en.content.length, ar.content.length);
    assert.ok(en.content.length > 0);
    for (const field of ["title", "excerpt"]) {
      assert.match(ar[field], /\p{Script=Arabic}/u);
      assert.match(en[field], /[a-z]/i);
      assert.doesNotMatch(en[field], /\p{Script=Arabic}/u);
    }
    for (const [index, paragraph] of en.content.entries()) {
      assert.match(ar.content[index], /\p{Script=Arabic}/u);
      assert.match(paragraph, /[a-z]/i);
      assert.doesNotMatch(paragraph, /\p{Script=Arabic}/u);
    }
  }
});

test("switching a journal article locale keeps its slug and formats the date", () => {
  const entry = blogEntries[0];
  assert.equal(getBlogPath(entry.slug, "ar"), `/blog/${entry.slug}`);
  assert.equal(getBlogPath(entry.slug, "en"), `/blog/${entry.slug}?lang=en`);
  assert.equal(formatBlogDate(entry, "en"), "31 March 2026");
  assert.match(formatBlogDate(entry, "ar"), /مارس/);
});
