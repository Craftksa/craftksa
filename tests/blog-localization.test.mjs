import assert from "node:assert/strict";
import test from "node:test";
import { blogEntries, formatBlogDate, getBlogPath, getLocalizedBlogCopy } from "../lib/blogEntries.js";

const blockText = (block) =>
  typeof block === "string" ? block : block.text ?? [block.head, ...block.rows].flat().join(" ");
const isLatinName = (text) => /^(LEED ID\+C|WELL)$/.test(text);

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
    for (const [index, block] of en.content.entries()) {
      const paragraph = blockText(block);
      const arabic = blockText(ar.content[index]);
      assert.equal(block.type, ar.content[index].type);
      assert.equal(block.rows?.length, ar.content[index].rows?.length);
      if (!isLatinName(arabic)) assert.match(arabic, /\p{Script=Arabic}/u);
      const citations = (text) => text.match(/\[\d+\]/g) ?? [];
      assert.deepEqual(citations(paragraph), citations(arabic));
      for (const mark of citations(arabic)) assert.ok(entry.references[Number(mark.slice(1, -1)) - 1]);
      assert.match(paragraph, /[a-z]/i);
      assert.doesNotMatch(paragraph, /\p{Script=Arabic}/u);
    }
  }
});

test("switching a journal article locale keeps its slug and formats the date", () => {
  const entry = blogEntries.find(({ slug }) => slug === "project-control-scheduling");
  assert.equal(getBlogPath(entry.slug, "ar"), `/blog/${entry.slug}`);
  assert.equal(getBlogPath(entry.slug, "en"), `/blog/${entry.slug}?lang=en`);
  assert.equal(formatBlogDate(entry, "en"), "31 March 2026");
  assert.match(formatBlogDate(entry, "ar"), /مارس/);
});
