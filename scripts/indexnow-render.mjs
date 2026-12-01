import { execFileSync } from "node:child_process";
import { mkdtemp, rmdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

function npm(cwd, args) {
  const options = { cwd, stdio: "inherit" };
  if (process.env.npm_execpath) {
    execFileSync(
      process.execPath,
      [process.env.npm_execpath, ...args],
      options,
    );
  } else if (process.platform === "win32") {
    execFileSync("cmd.exe", ["/d", "/c", "npm", ...args], options);
  } else {
    execFileSync("npm", args, options);
  }
}

export async function renderPages(root) {
  npm(root, ["run", "build:ssr"]);
  const entry = pathToFileURL(join(root, "dist-ssr", "entry-server.js"));
  const { routePaths, render } = await import(entry.href);
  return new Map(routePaths.map((path) => [path, render(path)]));
}

export async function previousPages(root, ref) {
  if (!ref || /^0+$/u.test(ref)) return new Map();
  const options = { cwd: root, encoding: "utf8" };
  const commit = execFileSync(
    "git",
    ["rev-parse", "--verify", "--end-of-options", `${ref}^{commit}`],
    options,
  ).trim();
  const temporary = await mkdtemp(join(tmpdir(), "musyg-indexnow-"));
  const checkout = join(temporary, "previous");
  try {
    execFileSync(
      "git",
      ["worktree", "add", "--detach", checkout, commit],
      options,
    );
    try {
      npm(checkout, ["ci", "--no-audit", "--no-fund"]);
      return await renderPages(checkout);
    } finally {
      execFileSync("git", ["worktree", "remove", "--force", checkout], options);
    }
  } finally {
    await rmdir(temporary);
  }
}

export function changedPaths(previous, current) {
  return [...current.keys()].filter((path) => {
    const before = previous.get(path);
    const after = current.get(path);
    return !before || before.head !== after.head || before.html !== after.html;
  });
}

export function isLivePage(document, page) {
  return (
    document.includes(page.head) &&
    document.includes(`<div id="root">${page.html}</div>`)
  );
}

// A later push can replace one route before the earlier revision was visible.
// Submit independently confirmed routes and poll only the outstanding ones.
export async function notifyLivePages(paths, pages, readLive, submit) {
  const confirmed = await Promise.all(
    paths.map(async (path) =>
      isLivePage(await readLive(path), pages.get(path)),
    ),
  );
  const ready = paths.filter((_, i) => confirmed[i]);
  if (ready.length) await submit(ready);
  return paths.filter((_, i) => !confirmed[i]);
}
