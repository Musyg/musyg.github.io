import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import App from "../../src/App";
import { publicRoutes } from "../../src/routes";

describe("Heading punctuation", () => {
  it("omits full stops from headings and individual hero lines in both languages", () => {
    const violations: string[] = [];
    for (const path of [
      ...publicRoutes.map((route) => route.path),
      "/404/",
      "/fr/404/",
    ]) {
      const page = document.createElement("div");
      page.innerHTML = renderToStaticMarkup(<App pathname={path} />);
      for (const heading of page.querySelectorAll(
        "h1, h2, h3, h4, h5, h6, #hero-title > span",
      )) {
        const text = heading.textContent?.trim() ?? "";
        if (/\.$/u.test(text)) violations.push(`${path}: ${text}`);
      }
      const accessibleTitle = page
        .querySelector("#hero-title")
        ?.getAttribute("aria-label");
      if (accessibleTitle?.includes("."))
        violations.push(`${path} accessible title: ${accessibleTitle}`);
      if (accessibleTitle)
        expect(page.querySelector("#hero-title")?.textContent).toBe(
          accessibleTitle,
        );
    }
    expect(violations).toEqual([]);
  });

  it("preserves version numbers and sentence punctuation outside headings", () => {
    const page = document.createElement("div");
    page.innerHTML = renderToStaticMarkup(<App pathname="/" />);
    const headings = Array.from(page.querySelectorAll("h3"), (heading) =>
      heading.textContent?.trim(),
    );
    expect(headings).toContain("StVault v1.1.0");
    expect(headings).toContain("Agent Resilience v0.1.0");
    expect(page.querySelector(".hero-lead")?.textContent).toBe(
      "I work on cybersecurity research and red teaming across the web, applications, crypto protocols, and AI. I also build agentic AI systems and full-stack software.",
    );
  });
});
