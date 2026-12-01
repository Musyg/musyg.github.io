import assert from "node:assert/strict";
import test from "node:test";
import {
  changedPaths,
  isLivePage,
  notifyLivePages,
} from "../../scripts/indexnow-render.mjs";

const page = (description, text) => ({
  head: `<meta name="description" content="${description}">`,
  html: `<main>${text}</main>`,
});
const document = ({ head, html }) =>
  `<html><head>${head}</head><body><div id="root">${html}</div></body></html>`;

test("compares the public head and body for each canonical language route", () => {
  const old = page("Previous English summary", "Previous English summary");
  const edited = page("New English summary", "New English summary");
  const fr = page("RÃ©sumÃ© franÃ§ais", "RÃ©sumÃ© franÃ§ais");
  const listing = page("Work", "Previous English summary");
  const updatedListing = page("Work", "New English summary");
  const before = new Map([
    ["/project/", old],
    ["/work/", listing],
    ["/fr/projet/", fr],
    ["/removed/", fr],
  ]);
  const after = new Map([
    ["/project/", edited],
    ["/work/", updatedListing],
    ["/fr/projet/", { ...fr }],
    ["/new/", fr],
  ]);
  assert.deepEqual(changedPaths(before, after), [
    "/project/",
    "/work/",
    "/new/",
  ]);
  assert.deepEqual(changedPaths(before, new Map(before)), []);
  assert.deepEqual(
    changedPaths(
      new Map([["/", old]]),
      new Map([["/", { ...old, head: edited.head }]]),
    ),
    ["/"],
  );
});

test("waits for the expected metadata and visible markup across same-day deployments", () => {
  const expected = page("new summary", "new body");
  assert.equal(isLivePage(document(expected), expected), true);
  assert.equal(
    isLivePage(document(page("old summary", "new body")), expected),
    false,
  );
  assert.equal(
    isLivePage(document(page("new summary", "old body")), expected),
    false,
  );
  assert.equal(isLivePage(expected.head + expected.html, expected), false);
});

test("an overwritten route cannot block or resubmit another route that went live", async () => {
  const target = page("revision B", "new content");
  const pages = new Map([
    ["/superseded/", target],
    ["/published/", target],
  ]);
  const batches = [];
  const reads = [];
  const read = (path) => {
    reads.push(path);
    return document(
      path === "/published/" ? target : page("revision C", "later content"),
    );
  };
  const notify = (ready) => batches.push(ready);
  let pending = await notifyLivePages([...pages.keys()], pages, read, notify);
  assert.deepEqual(pending, ["/superseded/"]);
  pending = await notifyLivePages(pending, pages, read, notify);
  assert.deepEqual(batches, [["/published/"]]);
  assert.deepEqual(reads, ["/superseded/", "/published/", "/superseded/"]);
  assert.deepEqual(pending, ["/superseded/"]);
});
