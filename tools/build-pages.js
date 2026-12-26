#!/usr/bin/env node
/*
 * Writes the static article pages (people, eras, king lists, "the world when…")
 * from the chart's own data (data.js, media.js) plus the hand-checked text in
 * tools/content/*.json. Run from the repo root:  node tools/build-pages.js
 * The output is committed, so the site itself still has no build step.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const SITE = "https://biblehistorychart.org";
const sandbox = {};
vm.createContext(sandbox);
for (const f of ["data.js", "media.js"]) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8").replace(/^(const|let) /gm, "var "), sandbox);
}
const { ITEMS, LANES, ERAS, TIES, FAMILY, PHOTOS, NOTE } = sandbox;
const read = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, "content", f), "utf8"));
const TEXT = Object.assign({}, ...fs.readdirSync(path.join(__dirname, "content")).filter((f) => /^people-\d+\.json$/.test(f)).sort().map(read));
const BOOKS = Object.entries({ ...read("books-ot.json"), ...read("books-nt.json") }).map(([slug, b], i) => ({ ...b, slug, i, nt: b.written[0] > 0 }));
const EVENT_TEXT = Object.assign({}, ...fs.readdirSync(path.join(__dirname, "content")).filter((f) => /^events-\d+\.json$/.test(f)).sort().map(read));
const ERA_TEXT = read("eras.json");
if (fs.existsSync(path.join(__dirname, "content", "lists-2.json"))) Object.assign(ERA_TEXT.lists, read("lists-2.json"));
const WORLD_TEXT = read("world.json");

const BY = Object.fromEntries(ITEMS.map((i) => [i.id, i]));
const LANE = Object.fromEntries(LANES.map((l) => [l.id, l]));
const overlaps = (o, s, e) => o.start <= e && (o.end ?? o.start) >= s;
const span = (o) => (o.end ?? o.start) - o.start;

/* ── Formatting (matches the chart) ── */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const fmtYear = (y) => (y < 0 ? `${-y} BC` : `AD ${y}`);
function fmtRange(it) {
  const c = it.approx ? "c. " : "";
  if (it.ongoing || (it.end != null && it.end >= 2026)) return `${c}${fmtYear(it.start)} – today`;
  if (it.end == null) return c + fmtYear(it.start);
  if (it.start < 0 && it.end < 0) return `${c}${-it.start}–${-it.end} BC`;
  if (it.start > 0) return `${c}AD ${it.start}–${it.end}`;
  return `${c}${fmtYear(it.start)} – ${fmtYear(it.end)}`;
}
const yearsBetween = (a, b) => Math.abs(b - a) - (Math.min(a, b) < 0 && Math.max(a, b) > 0 ? 1 : 0);
const num = (n) => n.toLocaleString("en-US");
const slugify = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* ── What gets a page ── */
const PEOPLE = Object.keys(TEXT);
const EVENTS = Object.keys(EVENT_TEXT);
for (const id of [...PEOPLE, ...EVENTS]) if (!BY[id]) throw new Error(`No chart item for ${id}`);
const ERA_PAGES = ERAS.map((e, i) => ({ ...e, slug: slugify(e.title), i }));
const WORLD = [
  ["jesus-was-born", "Jesus was born", -5, -5, "nativity"],
  ["jesus-was-crucified", "Jesus was crucified", 30, 30, "crucifixion"],
  ["the-exodus", "Moses led the Exodus", -1446, -1446, "exodus"],
  ["abraham-lived", "Abraham lived", -2166, -1991, "abraham"],
  ["david-was-king", "David was king", -1010, -970, "david"],
  ["solomon-built-the-temple", "Solomon built the Temple", -966, -959, "first-temple"],
  ["jerusalem-fell-to-babylon", "Jerusalem fell to Babylon", -586, -586, "jerusalem-falls"],
  ["the-jews-returned-from-exile", "the Jews returned from exile", -538, -515, "cyrus-decree"],
  ["noahs-flood", "Noah’s flood happened", -2458, -2458, "flood"],
  ["the-pyramids-were-built", "the pyramids were built", -2600, -2500, "giza"],
].map(([slug, phrase, s, e, anchor]) => ({ slug, phrase, s, e, anchor }));
const LISTS = {
  "kings-of-judah": "Kings of Judah in Order",
  "kings-of-israel": "Kings of Israel in Order",
  "kings-of-israel-and-judah": "Kings of Israel and Judah Side by Side",
  "prophets-timeline": "Timeline of the Prophets",
  "judges-in-order": "Judges of Israel in Order",
  "patriarchs-adam-to-abraham": "Patriarchs from Adam to Abraham",
};
for (const k of Object.keys(LISTS)) if (!ERA_TEXT.lists[k]) delete LISTS[k];

const URL = {};
for (const id of PEOPLE) URL[id] = `/people/${id}/`;
for (const id of EVENTS) URL[id] = `/events/${id}/`;
URL.revelation = "/books/revelation/"; // "John writes Revelation" is answered by the book page
const eraUrl = (e) => `/eras/${e.slug}/`;
const href = (id) => URL[id] || `/#${id}`;
const pname = (id) => (TEXT[id] || EVENT_TEXT[id])?.name || BY[id].title;
const eraOf = (y) => ERA_PAGES.find((e) => y >= e.start && y < e.end) || ERA_PAGES[ERA_PAGES.length - 1];

const isKing = (i) => i.disputed === NOTE.thiele && !/^Kingdom of/.test(i.title);
const JUDAH_KINGS = ITEMS.filter((i) => i.lane === "judah" && isKing(i));
const ISRAEL_KINGS = ITEMS.filter((i) => i.lane === "israel" && isKing(i));
const UNITED = ["saul", "david", "solomon"].map((id) => BY[id]);
const JUDGES = ["othniel", "ehud", "deborah", "gideon", "jephthah", "samson", "eli", "samuel"].map((id) => BY[id]);
const PATRIARCHS = ["adam", "seth", "enosh", "kenan", "mahalalel", "jared", "enoch", "methuselah", "lamech", "noah", "shem", "peleg", "terah", "abraham"].map((id) => BY[id]);
const PROPHETS = ["moses", "deborah", "samuel", "nathan", "elijah", "elisha", "jonah", "amos", "hosea", "isaiah", "micah",
  "jeremiah", "ezekiel", "daniel", "haggai", "john-baptist"].map((id) => BY[id]);

/* ── Shared pieces ── */
const BIBLE_LANES = ["people", "israel", "judah", "events"];
const EMPIRE_LANES = ["neighbors", "egypt", "assyria", "babylon", "persia", "greece", "rome"];
const WORLD_LANES = ["europe", "africa", "southasia", "eastasia", "americas", "oceania", "religion", "church"];

function refLink(ref) {
  const q = encodeURIComponent(ref.replace(/–/g, "-"));
  return `<a href="https://www.biblegateway.com/passage/?search=${q}&amp;version=${/Maccabees/.test(ref) ? "RSV" : "KJV"}" rel="noopener">${esc(ref)}</a>`;
}
const itemLink = (it) => `<a href="${href(it.id)}">${esc(it.title)}</a>`;
const paras = (list) => list.map((p) => `<p>${esc(p)}</p>`).join("\n");

function itemList(items) {
  if (!items.length) return "";
  return `<ul class="items">${items.map((o) =>
    `<li><span class="sw" style="--c:${LANE[o.lane].color}"></span><span>${itemLink(o)} <span class="d">${esc(fmtRange(o))}</span>${o.text ? `<br><small>${esc(o.text)}</small>` : ""}</span></li>`).join("")}</ul>`;
}

/* A small static chart: one row per lane, bars placed by year within the window.
 * Bars pack into sub-rows so they and their labels don't collide. It is packed twice,
 * for a desktop track (about 530px) and a phone track (about 320px, row names above),
 * and CSS shows one. A label that would run off the right edge sits left of its bar's end.
 * opts.rows replaces the lane rows with [name, color, items]; opts.link is the
 * full-chart hash to open; opts.maxRows caps the sub-rows per row on desktop. */
function miniChart(s, e, items, focusId, opts = {}) {
  const pad = opts.pad ?? Math.max(10, Math.round((e - s) * 0.15));
  const a = s - pad, b = e + pad, w = b - a;
  const clamp = (y) => Math.min(Math.max(y, a), b);
  const pct = (y) => `${(((clamp(y) - a) / w) * 100).toFixed(2)}%`;
  const shown = (o) => o.end == null ? o.start >= a && o.start <= b : Math.min(o.end, b) - Math.max(o.start, a) >= w * (opts.minWidth ?? 0.12);
  const label = (o) => o.title.replace(/ \(.*\)$/, "");
  const rows = (opts.rows || LANES.map((l) => [l.name, l.color, items.filter((o) => o.lane === l.id)]))
    .map(([name, color, all]) => [name, color, all.filter(shown).sort((x, y) => (y.id === focusId) - (x.id === focusId) || x.rank - y.rank || x.start - y.start)])
    .filter(([, , list]) => list.length);
  const pack = (px, maxRows) => rows.map(([name, color, list]) => {
    const subs = [];
    for (const o of list) {
      const s0 = clamp(o.start), e0 = clamp(o.end ?? o.start), lw = ((label(o).length * 7 + 18) / px) * w;
      const flip = s0 + lw > b && e0 - lw >= a;
      const from = flip ? Math.min(s0, e0 - lw) : s0, to = flip ? e0 : Math.max(e0, s0 + lw);
      let k = subs.findIndex((r) => r.every(([f, t]) => to <= f || from >= t));
      if (k < 0 && subs.length < maxRows) k = subs.push([]) - 1;
      if (k >= 0) subs[k].push([from, to, o, flip, s0, e0]);
    }
    const bars = subs.flatMap((r, k) => r.sort((x, y) => x[0] - y[0]).map(([, , o, flip, s0, e0], j) => {
      const room = ((flip ? e0 - (r[j - 1] ? r[j - 1][1] : a) : (r[j + 1] ? r[j + 1][0] : b) - s0) / w * 100).toFixed(1);
      const left = pct(o.start), width = `max(6px, calc(${pct(o.end ?? o.start)} - ${left}))`;
      return `<a class="mc-bar${o.id === focusId ? " focus" : ""}${o.end == null ? " pt" : ""}${flip ? " flip" : ""}" href="${href(o.id)}" style="--c:${color};--room:${room};left:${left};width:${width};top:${k * 22}px" title="${esc(o.title)}: ${esc(fmtRange(o))}"><span>${esc(label(o))}</span></a>`;
    }));
    return `<div class="mc-row"><div class="mc-lane">${esc(name)}</div><div class="mc-track" style="height:${subs.length * 22}px">${bars.join("")}</div></div>`;
  }).join("");
  const axis = `<div class="mc-axis"><span>${fmtYear(a)}</span><span>${fmtYear(b)}</span></div>`;
  const max = opts.maxRows ?? 4;
  return `<figure class="mini-chart"><div class="mc-wide">${axis}${pack(530, max)}</div><div class="mc-narrow">${axis}${pack(320, max * 2)}</div><figcaption><a href="/#${opts.link ?? focusId}">${esc(opts.caption || "Open this moment on the full chart")} →</a></figcaption></figure>`;
}
const contemporaries = (s, e, lanes, skip, rank = 2) =>
  ITEMS.filter((o) => o.id !== skip && lanes.includes(o.lane) && o.rank <= rank && overlaps(o, s, e))
    .sort((x, y) => x.start - y.start);

function photo(id) {
  const p = PHOTOS[id];
  if (!p) return "";
  return `<figure class="photo"><img src="${esc(p.src)}" alt="${esc(p.cap)}" loading="lazy" decoding="async"><figcaption>${esc(p.cap)}<small>${esc(p.lic)} · <a href="${esc(p.page)}" rel="noopener">Wikimedia Commons</a></small></figcaption></figure>`;
}

function chartDescription(it, name, lede) {
  if (lede.length <= 160) return lede;
  const summary = `${name} (${fmtRange(it)}): ${it.text}`;
  if (summary.length < 85) {
    const refs = it.refs[0] ? `Read ${it.refs[0]} and compare dates on the timeline.` : "Compare this date with biblical events on the timeline.";
    if (summary.length + refs.length < 160) return `${summary} ${refs}`;
  }
  if (summary.length <= 160) return summary;
  const source = it.refs[0] ? ` Read ${it.refs[0]} and compare` : " Compare";
  return `${name} on the timeline: ${fmtRange(it)}.${source} the people, events, and kingdoms of this period.`;
}

function page({ url, title, description, crumbs, main, schema = [], css, js = [] }) {
  if (title.length > 60) title = title.replace(/ \| Bible History Chart$/, "");
  if (description.length > 160) {
    const excerpt = description.slice(0, 160);
    const sentence = excerpt.match(/^.{25,159}(?<!\bc)[.!?](?=\s)/);
    if (sentence) description = sentence[0];
    else throw Error(`Write a shorter search description for ${url}`);
  }
  if (!schema.length) schema.push({
    "@context": "https://schema.org", "@type": "CollectionPage", name: crumbs.at(-1)[0],
    url: SITE + url, description, isPartOf: { "@id": SITE + "/#site" },
  });
  const ld = [{
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [["Bible History Chart", "/"], ...crumbs].map(([name, u], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + u })),
  }, ...schema];
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${SITE}${url}">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <meta property="og:type" content="${schema[0]["@type"] === "Article" ? "article" : "website"}">
  <meta property="og:url" content="${SITE}${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${SITE}/og.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preload" href="/fonts/sourceserif4.woff2" as="font" type="font/woff2" crossorigin>
  <script async src="https://tracerkit.com/t.js" data-key="tk_yv5ZA9VmTD7dKPX2"></script>
  <link rel="stylesheet" href="/fonts/fonts.css">
  <link rel="stylesheet" href="/pages.css">${css ? `\n  <link rel="stylesheet" href="/${css}">` : ""}${js.map((file) => `\n  <script defer src="/${file}"></script>`).join("")}
  <script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
  <header class="top"><a href="/"><img src="/logo.svg" alt="Bible History Chart" width="228" height="38"></a><a class="open" href="/">Open the chart</a></header>
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Chart</a>${crumbs.map(([n, u], i) => i === crumbs.length - 1 ? ` › <span>${esc(n)}</span>` : ` › <a href="${u}">${esc(n)}</a>`).join("")}</nav>
  <main>
${main}
  </main>
  <p class="foot">Dates follow a conservative chronology. Notes explain where scholars disagree. Scripture links open the KJV, or the RSV for Maccabees. <a href="/">Bible History Chart</a> is free, with no accounts or ads.</p>
  <nav class="foot family" aria-label="More church and Bible tools"><b>More church &amp; Bible tools:</b> <a href="https://scholionbible.com/">Scholion Bible</a> · <a href="https://knowmygifts.com/">Spiritual Gifts</a> · <a href="https://milestonemeter.com/">Milestone Meter</a> · <a href="https://churchwebsitestudio.com/">Church Website Studio</a><br><a href="/about/">About</a> · <a href="https://corey.co/">Built by Corey Haines</a> · <a href="https://corey.co/projects#church-bible-tools">More of my projects</a></nav>
</body>
</html>
`;
}

const article = (title, description, url) => ({
  "@context": "https://schema.org", "@type": "Article", headline: title, description, url: SITE + url,
  publisher: { "@type": "Organization", name: "Bible History Chart", url: SITE }, image: `${SITE}/og.png`,
});

/* ── People ── */
const ANCHORS = ["abraham", "moses", "david", "jesus"];
function personPage(id) {
  const it = BY[id], t = TEXT[id], end = it.end ?? it.start, era = eraOf(it.start);
  const url = URL[id], name = t.name || it.title;
  const title = `When Did ${name.replace(/^The /, "the ")} ${t.verb || "Live"}? (${fmtRange(it)})`;
  const description = chartDescription(it, name, t.lede);
  const bible = contemporaries(it.start, end, BIBLE_LANES.filter((l) => l !== "events"), id, 3)
    .filter((o) => !/^(Kingdom of|United Kingdom|Rule of)/.test(o.title));
  const events = contemporaries(it.start, end, ["events"], id, 3);
  const empires = contemporaries(it.start, end, EMPIRE_LANES, id);
  const world = contemporaries(it.start, end, WORLD_LANES, id);
  const parents = (FAMILY[id] || []).map(([p, note]) => BY[p] && `${itemLink(BY[p])}${note ? ` <small>(${esc(note)})</small>` : ""}`).filter(Boolean);
  const children = Object.entries(FAMILY).filter(([, ps]) => ps.some(([p]) => p === id)).map(([c]) => BY[c] && itemLink(BY[c])).filter(Boolean);
  const ties = TIES.filter((x) => x.a === id || x.b === id).map((x) => {
    const o = BY[x.a === id ? x.b : x.a];
    return o ? `<li>${itemLink(o)} <span class="d">${esc(fmtRange(o))}</span><br><small>${esc(x.note)}</small></li>` : "";
  }).join("");
  const rel = ANCHORS.filter((a) => a !== id).map((a) => {
    const o = BY[a], n = yearsBetween(o.start, it.start);
    if (n < 15) return `<li>${itemLink(o)} lived at about the same time.</li>`;
    return `<li>About ${num(Math.round(n / 10) * 10)} years ${it.start > o.start ? "after" : "before"} ${itemLink(o)} <span class="d">(${esc(fmtRange(o))})</span></li>`;
  }).join("");
  const sec = (h, list) => list.length ? `<section><h2>${h}</h2>${itemList(list)}</section>` : "";
  const main = `
<article>
  <p class="kicker">${esc(LANE[it.lane].name)} · <a href="${eraUrl(era)}">${esc(era.title)}</a></p>
  <h1>${esc(name)}</h1>
  <p class="dates">${esc(fmtRange(it))}${it.end != null ? ` · ${num(yearsBetween(it.start, it.end))} years` : ""}${it.disputed ? ' · <a href="#dating">Why dates vary</a>' : ""}</p>
  <p class="lede">${esc(t.lede)}</p>
  ${miniChart(it.start, end, [it, ...bible, ...empires].filter((o, i, a) => a.indexOf(o) === i), id, { caption: `See ${name} on the full chart` })}
  ${photo(id)}
  ${paras(t.body)}
  ${it.refs.length ? `<p class="refs"><b>Read it:</b> ${it.refs.map(refLink).join(" ")}</p>` : ""}
  ${it.disputed ? `<aside class="note" id="dating"><b>How sure are these dates?</b> ${esc(it.disputed)} <a href="/methodology/">Sources and dating methods</a></aside>` : ""}
  ${sec("Kings, prophets, and leaders of the same time", bible)}
  ${sec("Events of the Bible in these years", events)}
  ${sec("The empires and neighbors around Israel", empires)}
  ${sec("Elsewhere in the world", world)}
  ${parents.length || children.length ? `<section><h2>Family line</h2><ul class="plain">${parents.length ? `<li>Parent: ${parents.join(", ")}</li>` : ""}${children.length ? `<li>Children on the chart: ${children.join(", ")}</li>` : ""}</ul></section>` : ""}
  ${ties ? `<section><h2>Connected across time</h2><ul class="plain">${ties}</ul></section>` : ""}
  ${rel ? `<section><h2>How long before or after…</h2><ul class="plain">${rel}</ul></section>` : ""}
  <p class="cta"><a href="/#${id}">See ${esc(name)} on the full chart →</a></p>
</article>`;
  return page({ url, title, description, crumbs: [["People", "/people/"], [name, url]], main,
    schema: [{ ...article(title, description, url), about: { "@type": "Person", name, description: it.text } }] });
}

/* ── Eras ── */
function eraPage(e) {
  const t = ERA_TEXT.eras[e.slug], url = eraUrl(e), end = Math.min(e.end, 2026);
  const dates = `${fmtYear(e.start)} – ${e.end >= 2026 ? "today" : fmtYear(e.end)}`;
  const title = `${e.title} Timeline (${dates})`;
  const inEra = (lanes, rank) => ITEMS.filter((o) => lanes.includes(o.lane) && o.rank <= rank && overlaps(o, e.start, end - 1) && o.start >= e.start - 60)
    .sort((x, y) => x.start - y.start);
  const people = PEOPLE.map((id) => BY[id]).filter((o) => o.start >= e.start && o.start < e.end);
  const books = BOOKS.filter((b) => b.written[0] >= e.start && b.written[0] < e.end);
  const events = EVENTS.map((id) => BY[id]).filter((o) => o.start >= e.start && o.start < e.end).sort((x, y) => x.start - y.start);
  const prev = ERA_PAGES[e.i - 1], next = ERA_PAGES[e.i + 1];
  const main = `
<article>
  <p class="kicker">Era ${e.i + 1} of ${ERA_PAGES.length}</p>
  <h1>${esc(e.title)}</h1>
  <p class="dates">${esc(dates)}</p>
  <p class="lede">${esc(t.lede)}</p>
  ${miniChart(e.start, end, ITEMS.filter((o) => o.lane !== "books" && o.rank === 1 && overlaps(o, e.start, end)), null, { pad: Math.round((end - e.start) * 0.05), minWidth: 0.08, link: `era-${e.slug}`, caption: `See the ${e.title} on the full chart` })}
  ${paras(t.body)}
  ${people.length ? `<section><h2>People of this era</h2><ul class="chips">${people.map((o) => `<li><a href="${href(o.id)}">${esc(pname(o.id))}</a></li>`).join("")}</ul></section>` : ""}
  ${events.length ? `<section><h2>Events of this era</h2><ul class="chips">${events.map((o) => `<li><a href="${href(o.id)}">${esc(pname(o.id))}</a></li>`).join("")}</ul></section>` : ""}
  ${books.length ? `<section><h2>Books of the Bible written in this era</h2><ul class="chips">${books.map((b) => `<li><a href="${bookUrl(b)}">${esc(b.name)}</a></li>`).join("")}</ul></section>` : ""}
  <section><h2>Bible and Israel</h2>${itemList(inEra([...BIBLE_LANES, "books"], 2))}</section>
  <section><h2>Empires and neighbors</h2>${itemList(inEra(EMPIRE_LANES, 2))}</section>
  <section><h2>Elsewhere in the world</h2>${itemList(inEra(WORLD_LANES, 2))}</section>
  <nav class="pager">${prev ? `<a href="${eraUrl(prev)}">← ${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a href="${eraUrl(next)}">${esc(next.title)} →</a>` : ""}</nav>
  <p class="cta"><a href="/#era-${e.slug}">Explore the ${esc(e.title)} on the full chart →</a></p>
</article>`;
  const description = `${e.title} (${dates}): compare biblical events, people, and kingdoms with world history on the same timeline.`;
  return page({ url, title, description, crumbs: [["Eras", "/eras/"], [e.title, url]], main, schema: [article(title, description, url)] });
}

/* ── King and prophet lists ── */
const kingRows = (list) => list.map((k, i) => `<tr><td>${i + 1}</td><td>${itemLink(k)}</td><td>${esc(fmtRange(k))}</td><td>${k.end != null ? yearsBetween(k.start, k.end) || "&lt;1" : "&lt;1"}</td><td>${k.refs.slice(0, 1).map(refLink).join("")}</td></tr>`).join("");
const kingTable = (list) => `<table><thead><tr><th>#</th><th>Ruler</th><th>Reign</th><th>Years</th><th>Scripture</th></tr></thead><tbody>${kingRows(list)}</tbody></table>`;
/* ── Events and periods ── */
function eventPage(id) {
  const it = BY[id], t = EVENT_TEXT[id], end = it.end ?? it.start, era = eraOf(it.start);
  const url = URL[id], name = t.name || it.title, inline = name.replace(/^The /, "the ");
  const dated = `${t.q} (${fmtRange(it)})`;
  const title = dated.length > 60 ? t.q : dated;
  const description = chartDescription(it, name, t.lede);
  const bible = contemporaries(it.start, end, BIBLE_LANES.filter((l) => l !== "events"), id, 3)
    .filter((o) => !/^(Kingdom of|United Kingdom|Rule of)/.test(o.title));
  const events = contemporaries(it.start - 25, end + 25, ["events"], id, 3);
  const empires = contemporaries(it.start, end, EMPIRE_LANES, id);
  const world = contemporaries(it.start, end, WORLD_LANES, id);
  const ties = TIES.filter((x) => x.a === id || x.b === id).map((x) => {
    const o = BY[x.a === id ? x.b : x.a];
    return o ? `<li>${itemLink(o)} <span class="d">${esc(fmtRange(o))}</span><br><small>${esc(x.note)}</small></li>` : "";
  }).join("");
  const sec = (h, list) => list.length ? `<section><h2>${h}</h2>${itemList(list)}</section>` : "";
  const main = `
<article>
  <p class="kicker">${esc(LANE[it.lane].name)} · <a href="${eraUrl(era)}">${esc(era.title)}</a></p>
  <h1>${esc(t.q)}</h1>
  <p class="dates">${esc(name)} · ${esc(fmtRange(it))}${it.end != null ? ` · ${num(yearsBetween(it.start, it.end))} years` : ""}${it.disputed ? ' · <a href="#dating">Why dates vary</a>' : ""}</p>
  <p class="lede">${esc(t.lede)}</p>
  ${miniChart(it.start, end, [it, ...bible, ...empires].filter((o, i, a) => a.indexOf(o) === i), id, { caption: `See ${inline} on the full chart` })}
  ${photo(id)}
  ${paras(t.body)}
  ${it.refs.length ? `<p class="refs"><b>Read it:</b> ${it.refs.map(refLink).join(" ")}</p>` : ""}
  ${it.disputed ? `<aside class="note" id="dating"><b>How sure are these dates?</b> ${esc(it.disputed)} <a href="/methodology/">Sources and dating methods</a></aside>` : ""}
  ${sec("People and rulers of the time", bible)}
  ${sec("Other events of the Bible around this time", events)}
  ${sec("The empires and neighbors around Israel", empires)}
  ${sec("Elsewhere in the world", world)}
  ${ties ? `<section><h2>Connected across time</h2><ul class="plain">${ties}</ul></section>` : ""}
  <p class="cta"><a href="/#${id}">See ${esc(inline)} on the full chart →</a></p>
</article>`;
  return page({ url, title, description, crumbs: [["Events", "/events/"], [name, url]], main,
    schema: [{ ...article(t.q, description, url), about: { "@type": "Event", name, description: it.text } }] });
}

function listPage(slug) {
  const t = ERA_TEXT.lists[slug], h1 = LISTS[slug], url = `/lists/${slug}/`;
  let table, chart, note = NOTE.thiele, link = "era-divided-kingdom", ctaText = "See the kings on the full chart";
  if (slug === "judges-in-order") {
    table = `<table><thead><tr><th>#</th><th>Judge</th><th>Dates</th><th>Years</th><th>Scripture</th></tr></thead><tbody>${kingRows(JUDGES)}</tbody></table>`;
    const s = Math.min(...JUDGES.map((o) => o.start)), e = Math.max(...JUDGES.map((o) => o.end ?? o.start));
    link = "era-conquest-and-judges"; ctaText = "See the judges on the full chart"; note = BY.judges.disputed || BY.othniel.disputed || "";
    chart = miniChart(s, e, [], null, { pad: 10, minWidth: 0, maxRows: 8, link, caption: ctaText, rows: [["Judges", LANE[JUDGES[0].lane].color, JUDGES]] });
  } else if (slug === "patriarchs-adam-to-abraham") {
    const c = (o) => (o.approx ? "c. " : "");
    table = `<table><thead><tr><th>Patriarch</th><th>Born</th><th>Died</th><th>Lived</th><th>Scripture</th></tr></thead><tbody>${PATRIARCHS.map((p) =>
      `<tr><td>${itemLink(p)}</td><td>${c(p)}${fmtYear(p.start)}</td><td>${p.end != null ? c(p) + fmtYear(p.end) : "–"}</td><td>${p.end != null ? `${num(yearsBetween(p.start, p.end))} years` : "–"}</td><td>${p.refs.slice(0, 1).map(refLink).join("")}</td></tr>`).join("")}</tbody></table>`;
    link = "era-primeval-history"; ctaText = "See the patriarchs on the full chart"; note = BY.adam.disputed || "";
    chart = miniChart(-4114, -1991, [], null, { pad: 40, minWidth: 0, maxRows: 14, link, caption: ctaText, rows: [["Adam to Abraham", LANE.people.color, PATRIARCHS]] });
  } else if (slug === "kings-of-judah") table = `<h2>The united kingdom</h2>${kingTable(UNITED)}<h2>Kings of Judah</h2>${kingTable(JUDAH_KINGS)}`;
  else if (slug === "kings-of-israel") table = `<h2>The united kingdom</h2>${kingTable(UNITED)}<h2>Kings of Israel (the northern kingdom)</h2>${kingTable(ISRAEL_KINGS)}`;
  else if (slug === "prophets-timeline") table = `<table><thead><tr><th>Prophet</th><th>Active</th><th>Kings of the time</th><th>Scripture</th></tr></thead><tbody>${PROPHETS.map((p) => {
    const kings = [...UNITED, ...JUDAH_KINGS, ...ISRAEL_KINGS, BY.herod].filter((k) => overlaps(k, p.start, p.end ?? p.start));
    return `<tr><td>${itemLink(p)}</td><td>${esc(fmtRange(p))}</td><td>${kings.map(itemLink).join(", ") || "–"}</td><td>${p.refs.slice(0, 1).map(refLink).join("")}</td></tr>`;
  }).join("")}</tbody></table>`;
  else {
    const years = [...new Set([...JUDAH_KINGS, ...ISRAEL_KINGS].map((k) => k.start))].sort((a, b) => a - b);
    table = `<table class="side"><thead><tr><th>Year</th><th>Judah (south)</th><th>Israel (north)</th></tr></thead><tbody>${years.map((y) =>
      `<tr><td>${fmtYear(y)}</td><td>${JUDAH_KINGS.filter((k) => k.start === y).map((k) => `${itemLink(k)} <span class="d">${esc(fmtRange(k))}</span>`).join("<br>")}</td><td>${ISRAEL_KINGS.filter((k) => k.start === y).map((k) => `${itemLink(k)} <span class="d">${esc(fmtRange(k))}</span>`).join("<br>")}</td></tr>`).join("")}</tbody></table>`;
  }
  chart ??= miniChart(-1050, -586, [], null, { pad: 10, minWidth: 0, maxRows: 8, link: "era-divided-kingdom", caption: "See the kings on the full chart",
    rows: [["United kingdom", LANE.israel.color, UNITED], ["Judah", LANE.judah.color, JUDAH_KINGS], ["Israel", LANE.israel.color, ISRAEL_KINGS],
      ...(slug === "prophets-timeline" ? [["Prophets", LANE.people.color, PROPHETS.filter((p) => p.start >= -1060 && p.start < -580)]] : [])] });
  const title = `${h1} | Bible History Chart`;
  const main = `
<article>
  <h1>${esc(h1)}</h1>
  <p class="lede">${esc(t.lede)}</p>
  ${paras(t.body)}
  ${chart}
  ${note ? `<aside class="note"><b>About these dates:</b> ${esc(note)}</aside>` : ""}
  <div class="table-wrap">${table}</div>
  <p class="cta"><a href="/#${link}">${esc(ctaText)} →</a></p>
</article>`;
  const description = `${h1}: compare dates and Scripture references on a timeline, with notes on how to read the chronology.`;
  return page({ url, title, description, crumbs: [["Lists", "/lists/"], [h1, url]], main, schema: [article(h1, t.lede, url)] });
}

/* ── The world when… ── */
function worldPage(w) {
  const t = WORLD_TEXT[w.slug], url = `/world-when/${w.slug}/`, anchor = BY[w.anchor];
  const q = `What was happening in the world when ${w.phrase}?`;
  const items = ITEMS.filter((o) => o.lane !== "books" && o.id !== w.anchor && overlaps(o, w.s - 30, w.e + 30)).sort((x, y) => x.start - y.start);
  const regions = LANES.filter((l) => l.id !== "books").map((l) => [l, items.filter((o) => o.lane === l.id)]).filter(([, list]) => list.length);
  const main = `
<article>
  <p class="kicker">${esc(fmtRange(anchor))}</p>
  <h1>${esc(q)}</h1>
  <p class="lede">${esc(t.lede)}</p>
  ${miniChart(w.s, w.e, [anchor, ...items.filter((o) => o.rank <= 2)], w.anchor)}
  ${photo(w.anchor)}
  ${paras(t.body)}
  ${regions.map(([l, list]) => `<section><h2>${esc(l.name)}</h2>${itemList(list)}</section>`).join("")}
  <p class="cta"><a href="/#${w.anchor}">See this moment on the full chart →</a></p>
</article>`;
  const description = `${q} Compare people, kingdoms, and events across regions around ${fmtYear(w.s)} on the same timeline.`;
  return page({ url, title: `The world when ${w.phrase}`, description, crumbs: [["The world when…", "/world-when/"], [w.phrase, url]], main, schema: [article(q, t.lede, url)] });
}

/* ── Books of the Bible ── */
const bookUrl = (b) => `/books/${b.slug}/`;
const bookLabel = (b) => /^(Matthew|Mark|Luke|John)$/.test(b.name) ? `the Gospel of ${b.name}` : b.name === "Song of Songs" ? "the Song of Songs" : /^\d/.test(b.name) ? b.name : `the Book of ${b.name}`;
const bookRange = (b) => fmtRange({ start: b.written[0], end: b.written[1] === b.written[0] ? null : b.written[1], approx: b.approx });
function bookPage(b) {
  const [s, e] = b.written, url = bookUrl(b), era = eraOf(s);
  const q = `When Was ${bookLabel(b)} Written?`;
  const title = `${q} (${bookRange(b)})`;
  const description = `${q} See why the chart places ${b.name} at ${bookRange(b)}, who may have written it, and what was happening at the time.`;
  const bible = contemporaries(s, e, BIBLE_LANES.filter((l) => l !== "events"), null, 3).filter((o) => !/^(Kingdom of|United Kingdom|Rule of)/.test(o.title));
  const events = contemporaries(s, e, ["events"], null, 3);
  const empires = contemporaries(s, e, EMPIRE_LANES, null);
  const group = b.group && BY[b.group];
  const siblings = BOOKS.filter((o) => o !== b && o.group && o.group === b.group);
  const prev = BOOKS[b.i - 1], next = BOOKS[b.i + 1];
  const sec = (h, list) => list.length ? `<section><h2>${h}</h2>${itemList(list)}</section>` : "";
  const first = b.name === "Psalms" ? "Psalm 1" : `${b.name} 1`;
  const main = `
<article>
  <p class="kicker">${b.nt ? "New" : "Old"} Testament · Written in the <a href="${eraUrl(era)}">${esc(era.title)}</a></p>
  <h1>${esc(q)}</h1>
  <p class="dates">${esc(bookRange(b))}${b.disputed ? ' · <a href="#dating">Why dates vary</a>' : ""}</p>
  <ul class="facts"><li><b>Author:</b> ${esc(b.author)}</li>${b.covers ? `<li><b>Covers:</b> ${esc(fmtRange({ start: b.covers[0], end: b.covers[1] === b.covers[0] ? null : b.covers[1], approx: true }))}</li>` : ""}</ul>
  <p class="lede">${esc(b.lede)}</p>
  ${miniChart(s, e, [...(group ? [group] : []), ...bible, ...empires].filter((o, i, a) => a.indexOf(o) === i), b.group || "", { caption: "See it on the full chart" })}
  ${paras(b.body)}
  <p class="refs"><b>Read it:</b> ${refLink(first)}</p>
  ${b.disputed ? `<aside class="note" id="dating"><b>How sure is this date?</b> ${esc(b.disputed)} <a href="/methodology/">Sources and dating methods</a></aside>` : ""}
  ${sec("Kings, prophets, and leaders of the time", bible)}
  ${sec("Events of the Bible in these years", events)}
  ${sec("The empires and neighbors around Israel", empires)}
  ${siblings.length ? `<section><h2>Written in the same period</h2><ul class="chips">${siblings.map((o) => `<li><a href="${bookUrl(o)}">${esc(o.name)}</a> <span class="d">${esc(bookRange(o))}</span></li>`).join("")}</ul></section>` : ""}
  <nav class="pager">${prev ? `<a href="${bookUrl(prev)}">← ${esc(prev.name)}</a>` : "<span></span>"}${next ? `<a href="${bookUrl(next)}">${esc(next.name)} →</a>` : ""}</nav>
  <p class="cta"><a href="/#${b.group || ""}">See when the books were written on the full chart →</a></p>
</article>`;
  return page({ url, title, description, crumbs: [["Books", "/books/"], [b.name, url]], main,
    schema: [{ ...article(q, description, url), about: { "@type": "Book", name: b.name, author: b.author } }] });
}

/* ── Hubs ── */
function hub(url, h1, intro, groups) {
  const main = `
<article>
  <h1>${esc(h1)}</h1>
  <p class="lede">${esc(intro)}</p>
  <p><a href="/library/">Browse the study library →</a></p>
  ${groups.map(([h, links]) => `<section>${h ? `<h2>${h}</h2>` : ""}<ul class="chips">${links.map(([n, u, d]) => `<li><a href="${u}">${esc(n)}</a>${d ? ` <span class="d">${esc(d)}</span>` : ""}</li>`).join("")}</ul></section>`).join("")}
</article>`;
  return page({ url, title: `${h1} | Bible History Chart`, description: intro, crumbs: [[h1, url]], main });
}

/* ── Write everything ── */
const out = {};
for (const id of PEOPLE) out[URL[id]] = personPage(id);
for (const id of EVENTS) out[URL[id]] = eventPage(id);
for (const e of ERA_PAGES) out[eraUrl(e)] = eraPage(e);
for (const slug of Object.keys(LISTS)) out[`/lists/${slug}/`] = listPage(slug);
for (const w of WORLD) out[`/world-when/${w.slug}/`] = worldPage(w);
for (const b of BOOKS) out[bookUrl(b)] = bookPage(b);
out["/people/"] = hub("/people/", "People of the Bible", "When each major figure of the Bible lived, and who else was alive at the same time, era by era.",
  ERA_PAGES.map((e) => [e.title, PEOPLE.map((id) => BY[id]).filter((o) => eraOf(o.start) === e).map((o) => [pname(o.id), URL[o.id], fmtRange(o)])]).filter(([, l]) => l.length));
if (EVENTS.length) out["/events/"] = hub("/events/", "Events of Bible History", "When the great events of the Bible and of Jewish and Christian history happened, and what else was happening at the time, era by era.",
  ERA_PAGES.map((e) => [e.title, EVENTS.map((id) => BY[id]).filter((o) => eraOf(o.start) === e).sort((x, y) => x.start - y.start).map((o) => [pname(o.id), URL[o.id], fmtRange(o)])]).filter(([, l]) => l.length));
out["/eras/"] = hub("/eras/", "Eras of Bible History", "Nineteen eras from Creation to today, each with the people, kingdoms, and empires of its time.",
  [["", ERA_PAGES.map((e) => [e.title, eraUrl(e), `${fmtYear(e.start)} – ${e.end >= 2026 ? "today" : fmtYear(e.end)}`])]]);
out["/books/"] = hub("/books/", "When Each Book of the Bible Was Written", "All 66 books of the Bible, with when and by whom each was written, according to tradition and to scholars who date them differently.",
  [["Old Testament", BOOKS.filter((b) => !b.nt).map((b) => [b.name, bookUrl(b), bookRange(b)])], ["New Testament", BOOKS.filter((b) => b.nt).map((b) => [b.name, bookUrl(b), bookRange(b)])]]);
out["/world-when/"] = hub("/world-when/", "The World When…", "What was happening across the world at the great moments of the Bible, region by region.",
  [["", WORLD.map((w) => [`…${w.phrase}`, `/world-when/${w.slug}/`, `${fmtYear(w.s)}${w.s !== w.e ? ` – ${fmtYear(w.e)}` : ""}`])]]);

require("./library")({ out, page, article, ITEMS, BY, LANE, sandbox, esc, href, fmtYear, fmtRange, refLink, miniChart, yearsBetween, BOOKS, pname, itemList, LISTS, SITE, WORLD });
for (const dir of ["books", "eras", "people", "events", "lists", "world-when", "maps", "places", "timelines", "religions", "family-trees", "years-between", "contemporaries", "library", "study-tools", "printables", "methodology"]) {
  fs.rmSync(path.join(ROOT, dir), { recursive: true, force: true });
}
for (const [u, html] of Object.entries(out)) {
  const f = path.join(ROOT, u, "index.html");
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}

// Which chart items have a page, for the details panel's "Read more" link.
fs.writeFileSync(path.join(ROOT, "pages.js"), `/* Generated by tools/build-pages.js. */\nconst PAGES = ${JSON.stringify(Object.fromEntries([...[...PEOPLE, ...EVENTS, "revelation"].map((id) => [id, URL[id]]), ...Object.entries(Object.groupBy(BOOKS.filter((b) => b.group), (b) => b.group)).map(([g, l]) => [g, l.length === 1 ? bookUrl(l[0]) : "/books/"])]))};\n`);

const urls = ["/", "/about/", ...Object.keys(out)].sort();
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Wrote ${Object.keys(out).length} pages and sitemap.xml`);
