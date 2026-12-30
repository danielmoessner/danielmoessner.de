import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { loadImage } from "@napi-rs/canvas";
import cv from "../src/content/cv.json" with { type: "json" };

const pages = readdirSync("dist", { recursive: true }).filter((file) => file.endsWith(".html"));
const read = (file) => readFileSync("dist/" + file, "utf8");
const origin = "https://danielmoessner.de";
const locations = (file) => [...read(file).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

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

test("robots.txt points to a sitemap covering exactly the indexable canonical pages", () => {
  assert.ok(read("robots.txt").includes(`Sitemap: ${origin}/sitemap-index.xml`));
  assert.deepEqual(locations("sitemap-index.xml"), [`${origin}/sitemap-0.xml`]);
  const expected = [];
  for (const file of pages) {
    if (!file.endsWith("index.html")) continue;
    const html = read(file);
    if (html.includes('name="robots" content="noindex"')) continue;
    const url = origin + "/" + file.replace(/index\.html$/, "");
    assert.ok(html.includes(`<link rel="canonical" href="${url}"`), file);
    expected.push(url);
  }
  assert.deepEqual(locations("sitemap-0.xml").sort(), expected.sort());
});

test("every page in the sitemap has a unique title and description", () => {
  const titles = new Set();
  const descriptions = new Set();
  const urls = locations("sitemap-0.xml");
  assert.ok(urls.length > 0);

  for (const url of urls) {
    const path = new URL(url).pathname;
    const html = read(path.slice(1) + "index.html");
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1].trim();
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1].trim();
    assert.ok(title, path + " needs a title");
    assert.ok(description, path + " needs a description");
    assert.ok(!titles.has(title), path + " repeats a title");
    assert.ok(!descriptions.has(description), path + " repeats a description");
    titles.add(title);
    descriptions.add(description);
  }
});

test("link previews match each page and only the CV titles include the name", async () => {
  const images = new Set();
  for (const page of pages) {
    const html = read(page).replaceAll("&#38;", "&amp;");
    if (/<meta http-equiv="refresh"/i.test(html)) continue;
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const meta = Object.fromEntries(
      [...html.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)"/g)].map(
        ([, name, content]) => [name, content],
      ),
    );
    assert.equal(title.includes(cv.name), page.startsWith("cv/"), page);
    for (const prefix of ["og", "twitter"]) {
      assert.equal(meta[prefix + ":title"], title, page);
      assert.equal(meta[prefix + ":description"], meta.description, page);
      assert.ok(meta[prefix + ":image:alt"], page);
    }
    assert.equal(meta["twitter:card"], "summary_large_image", page);
    assert.equal(meta["twitter:image"], meta["og:image"], page);
    const url = new URL(meta["og:image"]);
    assert.equal(url.origin, origin, page);
    if (page === "cv/print/index.html") {
      assert.equal(url.pathname, "/og/cv.jpg");
      continue;
    }
    assert.ok(!images.has(url.pathname), page + " repeats a preview");
    images.add(url.pathname);
    const image = await loadImage("dist" + url.pathname);
    assert.deepEqual([image.width, image.height], [1200, 630], page);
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

test("the profile opens the CV in a new tab and both CV routes prompt for printing", () => {
  const resume = read("cv/index.html");
  const print = read("cv/print/index.html");
  const homepage = read("index.html");
  const profile = homepage.match(/<section\b[^>]*id="ueber-mich"[^>]*>[\s\S]*?<\/section>/)[0];
  assert.equal(homepage.match(/href="\/cv\/"/g)?.length, 1);
  assert.match(profile, /href="\/cv\/"[^>]*target="_blank"[^>]*rel="noopener"/);
  assert.doesNotMatch(homepage, /\/cv\/print|Drucken \/ PDF|window\.print\(/);
  for (const page of [resume, print]) {
    assert.equal(page.match(/window\.print\(/g)?.length, 1);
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

test("the homepage links to all three original Tortuga service URLs", () => {
  const homepage = read("index.html");
  for (const slug of ["webdesign", "individuelle-programmierung", "google-ads"]) {
    const url = `/leistungen/${slug}/`;
    assert.ok(homepage.includes(`href="${url}"`));
    const service = read(url.slice(1) + "index.html");
    assert.ok(service.includes('href="/#leistungen"'));
    assert.ok(service.includes(`href="mailto:${cv.email}?subject=`));
  }
});

test("old profile, contact and portfolio routes still lead to the right content", () => {
  for (const [page, target] of Object.entries({
    "ueber-mich": "/#ueber-mich",
    "ueber-uns": "/#ueber-mich",
    kontakt: "/#kontakt",
    referenzen: "/projekte/",
    portfolio: "/projekte/",
    leistungen: "/#leistungen",
    "google-ads": "/leistungen/google-ads/",
    "leistungen/google-werbung": "/leistungen/google-ads/",
  })) {
    assert.ok(read(page + "/index.html").includes("url=" + target), page);
  }
});
