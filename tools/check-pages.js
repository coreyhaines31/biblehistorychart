// Check what a crawler can discover in the published HTML without running JavaScript.
const fs = require("node:fs");
const assert = require("node:assert/strict");
const origin = "https://biblehistorychart.org";
const sitemap = fs.readFileSync("sitemap.xml", "utf8");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const pages = new Set(urls);
assert.equal(pages.size, urls.length, "Duplicate sitemap entry");
const titles = new Set(), descriptions = new Set(), linked = new Set();
const depth = new Map([[origin + "/", 0]]);
for (const [url, distance] of depth) {
  const path = new URL(url).pathname;
  const html = fs.readFileSync(`.${path}index.html`, "utf8");
  assert(html.includes(`<link rel="canonical" href="${url}">`), `Wrong canonical: ${url}`);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `Expected one heading: ${url}`);
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="(.+?)"/)?.[1];
  assert(title && !titles.has(title), `Missing or duplicate title: ${url}`);
  assert(desc && !descriptions.has(desc), `Missing or duplicate description: ${url}`);
  titles.add(title);
  descriptions.add(desc);
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  const types = (schema["@graph"] || schema).map(item => item["@type"]);
  if (path === "/") assert(types.includes("WebSite"));
  else assert(types.includes("BreadcrumbList"), `Missing breadcrumbs: ${url}`);
  if (path === "/" || /^\/study-tools\/.+\/$/.test(path)) assert(types.includes("WebApplication"), url);
  else if (path === "/about/") assert(types.includes("AboutPage"), url);
  else if (path.split("/").length === 3 && path !== "/methodology/") assert(types.includes("CollectionPage"), url);
  else assert(types.includes("Article"), url);
  for (const [, ref] of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    const target = new URL(ref, url);
    if (target.origin !== origin || !target.pathname.endsWith("/")) continue;
    const dest = origin + target.pathname;
    assert(pages.has(dest), `Broken link from ${path} to ${dest}`);
    if (!depth.has(dest)) depth.set(dest, distance + 1);
    if (dest !== url && path.split("/").length > 3) linked.add(dest);
  }
}
for (const url of pages) {
  assert(depth.get(url) <= 3, `Unreachable or too deep: ${url}`);
  if (new URL(url).pathname.split("/").length > 3) assert(linked.has(url), `Only linked from indexes: ${url}`);
}
console.log(`Checked ${pages.size} URLs, maximum link depth ${Math.max(...depth.values())}.`);
