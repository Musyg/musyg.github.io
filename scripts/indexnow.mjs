// Notify IndexNow about the public routes that changed, using the same rendered
// head and body as prerender.mjs. Run npm ci first (Node.js 24 and npm 11).
//
//   node scripts/indexnow.mjs --since <git-ref> [--wait] [--dry-run]
//   node scripts/indexnow.mjs --all [--wait] [--dry-run]
//   node scripts/indexnow.mjs [--wait] [--dry-run] /path/ /other/path/

import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  changedPaths,
  isLivePage,
  previousPages,
  renderPages,
} from "./indexnow-render.mjs";

const host = "musyg.com";
const origin = `https://${host}`;
const endpoint = "https://api.indexnow.org/indexnow";
const root = fileURLToPath(new URL("../", import.meta.url));

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const sinceIndex = args.indexOf("--since");
const since = sinceIndex >= 0 ? args[sinceIndex + 1] : null;
if (sinceIndex >= 0 && (since === undefined || since.startsWith("--")))
  throw new Error("--since requires a Git ref (use --all for every route)");
const explicit = args.filter(
  (value, index) =>
    value.startsWith("/") && (sinceIndex < 0 || index !== sinceIndex + 1),
);

const pages = await renderPages(root);
let paths;
if (flag("--all") || since === "" || (since && /^0+$/u.test(since))) {
  paths = [...pages.keys()];
} else if (since !== null) {
  paths = changedPaths(await previousPages(root, since), pages);
} else {
  paths = [...new Set(explicit.filter((path) => pages.has(path)))];
}

if (paths.length === 0) {
  console.log("IndexNow: no changed pages to submit.");
  process.exit(0);
}

const urls = paths.map((path) => new URL(path, origin).href);
console.log(`IndexNow: ${urls.length} page(s)\n${urls.join("\n")}`);
if (flag("--wait")) {
  const deadline = Date.now() + 15 * 60 * 1000;
  const options = {
    headers: { "Cache-Control": "no-cache" },
    redirect: "error",
  };
  for (;;) {
    try {
      const sitemap = await fetch(`${origin}/sitemap.xml`, {
        ...options,
        signal: AbortSignal.timeout(10_000),
      });
      if (sitemap.ok) {
        const xml = await sitemap.text();
        const results = await Promise.all(
          paths.map(async (path, i) => {
            if (!xml.includes(`<loc>${urls[i]}</loc>`)) return false;
            const response = await fetch(urls[i], {
              ...options,
              signal: AbortSignal.timeout(10_000),
            });
            return (
              response.ok && isLivePage(await response.text(), pages.get(path))
            );
          }),
        );
        if (results.every(Boolean)) break;
      }
    } catch {
      // A transient deployment or network error leaves the batch unsubmitted.
    }
    if (Date.now() >= deadline)
      throw new Error("Expected public pages did not go live within 15 min");
    console.log("Waiting for the deployment to go live...");
    await new Promise((resolve) => setTimeout(resolve, 20_000));
  }
}

if (flag("--dry-run")) {
  console.log("Dry run: nothing submitted.");
  process.exit(0);
}

const keyFile = (await readdir(join(root, "public"))).find((name) =>
  /^[a-f0-9]{32}\.txt$/u.test(name),
);
if (!keyFile) throw new Error("IndexNow key file is missing from public/");
const key = keyFile.slice(0, -4);
const keyLocation = `${origin}/${keyFile}`;
const liveKey = await fetch(keyLocation).then((response) =>
  response.ok ? response.text() : "",
);
if (liveKey.trim() !== key)
  throw new Error(`Key file is not served at ${keyLocation}`);

const response = await fetch(endpoint, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation, urlList: urls }),
});
console.log(`IndexNow response: ${response.status}`);
if (![200, 202].includes(response.status)) process.exit(1);
