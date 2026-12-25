import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { FALLBACK_VERSION, SITE_URL } from "../src/constants/release.ts";

const ROOT_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

test("index.html maintains valid SEO metadata and active JSON-LD SSOT", () => {
  const html = readFileSync(path.join(ROOT_DIR, "index.html"), "utf8");

  assert.match(html, /<html\s+lang="en">/);
  assert.equal(
    /<meta\s+name="keywords"/i.test(html),
    false,
    "Omit ignored meta keywords tag",
  );

  const canonicalMatches = [
    ...html.matchAll(/<link\s+rel="canonical"\s+href="([^"]+)"/gi),
  ];
  assert.equal(canonicalMatches.length, 1, "Expected exactly 1 canonical tag");
  assert.equal(canonicalMatches[0][1], `${SITE_URL}/`);

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  assert.ok(titleMatch, "Expected <title> tag");
  const titleLen = titleMatch[1].trim().length;
  assert.ok(
    titleLen >= 30 && titleLen <= 70,
    `Title length ${titleLen} outside 30..70 range`,
  );

  const descMatch = html.match(
    /<meta\s+name="description"\s+content="([^"]+)"/i,
  );
  assert.ok(descMatch, "Expected meta description tag");
  const descLen = descMatch[1].trim().length;
  assert.ok(
    descLen >= 110 && descLen <= 165,
    `Description length ${descLen} outside 110..165 range`,
  );

  for (const prop of ["og:title", "og:description", "og:url", "og:image"]) {
    assert.ok(
      html.includes(`property="${prop}"`),
      `Missing Open Graph tag: ${prop}`,
    );
  }

  const ldMatches = [
    ...html.matchAll(
      /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi,
    ),
  ];
  assert.equal(ldMatches.length, 1, "Expected exactly 1 JSON-LD block");

  const parsed = JSON.parse(ldMatches[0][1]);
  assert.equal(parsed["@context"], "https://schema.org");
  assert.ok(Array.isArray(parsed["@graph"]), "Expected JSON-LD @graph array");

  const types = parsed["@graph"].map((node) => node["@type"]);
  assert.ok(types.includes("WebSite"), "Expected WebSite schema");
  assert.ok(
    types.includes("SoftwareApplication"),
    "Expected SoftwareApplication schema",
  );
  assert.equal(types.includes("FAQPage"), false, "Avoid retired FAQPage schema");
  assert.equal(types.includes("HowTo"), false, "Avoid retired HowTo schema");

  const appNode = parsed["@graph"].find(
    (node) => node["@type"] === "SoftwareApplication",
  );
  assert.equal(appNode.url, `${SITE_URL}/`);
  assert.equal(appNode.softwareVersion, FALLBACK_VERSION.replace(/^v/, ""));
  assert.equal(
    "aggregateRating" in appNode,
    false,
    "Do not emit unbacked aggregateRating",
  );
});

test("robots.txt and sitemap.xml stay aligned with SITE_URL and protocol rules", () => {
  const robots = readFileSync(
    path.join(ROOT_DIR, "public", "robots.txt"),
    "utf8",
  );
  assert.match(robots, /User-agent:\s*\*/);
  assert.match(robots, /Allow:\s*\//);
  assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`));

  const sitemap = readFileSync(
    path.join(ROOT_DIR, "public", "sitemap.xml"),
    "utf8",
  );
  assert.ok(sitemap.includes(`<loc>${SITE_URL}/</loc>`));
  assert.match(sitemap, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
  assert.equal(
    sitemap.includes("<priority>"),
    false,
    "Omit ignored sitemap <priority>",
  );
  assert.equal(
    sitemap.includes("<changefreq>"),
    false,
    "Omit ignored sitemap <changefreq>",
  );
});
