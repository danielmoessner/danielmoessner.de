import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const pages = readdirSync("dist", { recursive: true }).filter((file) => file.endsWith(".html"));
const read = (file) => readFileSync("dist/" + file, "utf8");

test("all internal links, fragments and images resolve in the static build", () => {
  for (const page of pages) {
    const links = read(page).matchAll(/(?:href|src)="(\/[^"]*|#[^"]*)"/g);
    for (const [, href] of links) {
      const { pathname, hash } = new URL(href, "https://example.org/" + page);
      const file = pathname.slice(1) + (pathname.endsWith("/") ? "index.html" : "");
      assert.ok(existsSync("dist/" + file), page + " links to missing " + href);
      if (hash) {
        assert.ok(
          read(file).includes('id="' + hash.slice(1) + '"'),
          page + " links to missing " + href,
        );
      }
    }
  }
});

test("the archive lists each project once, including work from both portfolios", () => {
  const links = [...read("projekte/index.html").matchAll(/href="(\/referenzen\/[^/"]+\/)"/g)].map(
    (match) => match[1],
  );
  const projects = pages.filter(
    (page) => page.startsWith("referenzen/") && page !== "referenzen/index.html",
  );
  assert.equal(links.length, projects.length);
  assert.equal(new Set(links).size, links.length);
  assert.ok(links.includes("/referenzen/lodge2713/"));
  assert.ok(links.includes("/referenzen/factfield/"));
  assert.ok(links.includes("/referenzen/vfr-garching-trainingsdatenbank/"));
});

test("old profile, contact and portfolio routes still lead to the right content", () => {
  for (const [page, target] of Object.entries({
    "ueber-mich": "/#ueber-mich",
    "ueber-uns": "/#ueber-mich",
    kontakt: "/#kontakt",
    referenzen: "/projekte/",
    portfolio: "/projekte/",
  })) {
    assert.ok(read(page + "/index.html").includes("url=" + target), page);
  }
});
