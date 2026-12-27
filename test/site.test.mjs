import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import cv from "../src/content/cv.json" with { type: "json" };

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

test("the built CV and homepage reflect the shared CV data", () => {
  const decode = (html) => html.replaceAll("&#39;", "'").replaceAll("&amp;", "&");
  const resume = decode(read("cv/index.html"));
  const homepage = decode(read("index.html"));
  for (const value of [cv.name, cv.phone, cv.email, cv.github, cv.linkedin]) {
    assert.ok(homepage.includes(value), `Missing ${value} on the homepage`);
    assert.ok(resume.includes(value), `Missing ${value} on the CV`);
  }
  for (const value of [
    cv.title,
    cv.location,
    cv.oneliner,
    cv.summary,
    ...Object.values(cv.skills),
  ]) {
    assert.ok(resume.includes(value), `Missing ${value} on the CV`);
  }
  for (const { company, job, date, duration, work } of Object.values(cv.history).flat()) {
    for (const value of [company, job, date, ...work]) {
      assert.ok(resume.includes(value), `Missing ${value} for ${company}`);
    }
    if (duration) assert.ok(resume.includes(duration));
  }
});

test("the homepage opens the same standalone CV for reading and printing", () => {
  const resume = read("cv/index.html");
  const print = read("cv/print/index.html");
  const homepage = read("index.html");
  assert.match(homepage, /href="\/cv\/"/);
  const link = homepage.match(/<a\b[^>]*href="\/cv\/print\/"[^>]*>/)?.[0];
  assert.match(link, /target="_blank"/);
  assert.doesNotMatch(resume, /window\.print\(/);
  assert.match(print, /window\.print\(/);
  for (const page of [resume, print]) {
    assert.match(page, /href="\/print\.css"/);
    assert.doesNotMatch(page, /<nav\b|<footer\b|Drucken \/ PDF/);
    const headings = [...page.matchAll(/<h2\b[^>]*>([^<]+)<\/h2>/g)].map((match) => match[1]);
    assert.deepEqual(headings, ["Professional Profile", "Skills", "Career"]);
  }
  const document = (html) => html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)[0];
  assert.equal(document(print), document(resume));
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
