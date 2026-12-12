// Register everything first so articles can point to related guides across collections.
module.exports = (ctx) => {
  const { out, page, article, esc, href, BY, LISTS, SITE, WORLD } = ctx;
  const sections = {
    maps: ["Bible maps", "Follow a journey or compare the geography of kingdoms, cities, and regions.", "exodus-and-wilderness"],
    "family-trees": ["Biblical family trees", "Trace a family branch, compare genealogies, and read the passages behind each relationship.", "the-patriarchs"],
    timelines: ["Bible timelines", "Follow a person, a book, or a whole period through its turning points.", "united-kingdom"],
    "years-between": ["Years between events", "Measure the distance between two dates and see the events that connect them.", "israel-in-egypt"],
    contemporaries: ["Biblical contemporaries", "Compare lives, ministries, and reigns. See when the texts actually describe a meeting.", "divided-kingdom"],
    places: ["Biblical places", "Find ancient cities, rivers, and regions on a modern map, with notes on disputed locations.", "conquest-and-judges"],
    lists: ["Bible lists and reference charts", "Look up kings, prophets, tribes, books, and teachings alongside their Scripture references.", "return-and-persian-period"],
    religions: ["World religions", "Explore where religious traditions began, how they spread, and where their histories intersect.", "rise-of-islam"],
    tools: ["Bible study tools", "Compare dates, explore a year, trace families, plan your reading, or make a timeline of your own.", "early-church-and-late-antiquity"],
    printables: ["Free printable Bible charts", "Print a chart for your classroom, study group, or home. No email or account required.", "renaissance-and-reformation"],
  };
  const root = (group) => group === "tools" ? "/study-tools/" : `/${group}/`;
  const entries = [], hubs = {};
  const add = (group, slug, title, description, body, { ids = [], css, js } = {}) => {
    const url = root(group) + (slug ? `${slug}/` : "");
    if (!sections[group] || !/^[a-z0-9-]*$/.test(slug) || out[url] || entries.some((e) => e.url === url)) throw Error(`Invalid or duplicate page: ${url}`);
    for (const id of ids) if (!BY[id]) throw Error(`Unknown chart item ${id} for ${url}`);
    const entry = { group, slug, title, description, url, body, ids, css, js };
    if (slug) entries.push(entry);
    else hubs[group] = entry;
  };
  for (const file of ["atlas", "trees", "timelines", "comparisons", "references", "study", "printables"]) {
    require(`./${file}`)({ ...ctx, add, entries });
  }
  const library = ["Study library", "/library/"];
  const methodology = ["Sources and dating methods", "/methodology/"];
  out[methodology[1]] = require("./methodology")(ctx, [library, methodology]);
  const resources = new Map(entries.map(e => [e.url, e]));
  const searchContext = {
    maps: "Explore the geography on an interactive Bible map.",
    places: "Locate the site on a map and read the biblical passages.",
    "family-trees": "Trace the family branches with Scripture references.",
    religions: "Follow the historical milestones and compare dates on the chart.",
    timelines: "Follow the events in order with dates and Scripture references.",
    printables: "Download a free PDF to print at home or share with a study group.",
  };
  for (const [slug, title] of Object.entries(LISTS)) {
    const url = `/lists/${slug}/`;
    resources.set(url, {url, title});
  }
  const reading = {
    genesis: "days-of-creation patriarchs-adam-to-abraham",
    exodus: "pharaohs-in-the-bible tabernacle-furnishings",
    leviticus: "feasts-of-israel high-priests-in-the-bible",
    judges: "judges-in-order", "1-kings": "kings-of-israel kings-of-israel-and-judah",
    "2-kings": "kings-of-judah prophets-timeline", "2-chronicles": "kings-of-israel-and-judah",
    matthew: "beatitudes herods-in-the-bible", john: "seven-i-am-statements",
    acts: "companions-of-paul new-testament-writers", galatians: "fruit-of-the-spirit",
    "1-corinthians": "spiritual-gifts", ephesians: "armor-of-god",
    revelation: "seven-seals seven-trumpets seven-bowls",
  };
  const more = (links) => `<section class="study-more"><h2>Explore further</h2><ul class="plain">${links.map(({url, title}) => `<li><a href="${url}">${esc(title)}</a></li>`).join("")}</ul></section>`;
  const related = (ids, exclude) => {
    const groups = new Map();
    for (const entry of entries) {
      const score = ids.filter((id) => entry.ids.includes(id)).length;
      if (!score || entry.group === exclude) continue;
      const weight = score + score / entry.ids.length + (ids.includes(entry.slug) ? 2 : 0);
      if (weight > (groups.get(entry.group)?.weight || 0)) groups.set(entry.group, { ...entry, weight });
    }
    return [...groups.values()].sort((a,b) => b.weight - a.weight).slice(0, 4);
  };
  for (const book of ctx.BOOKS) {
    const url = `/books/${book.slug}/`;
    const links = (reading[book.slug]?.split(" ") || []).map(key => resources.get(`/lists/${key}/`));
    links.push(resources.get("/study-tools/chronological-reading-plan/"));
    out[url] = out[url].replace("</article>", `${more(links)}\n</article>`);
  }
  for (const id of Object.keys(BY)) {
    const url = href(id);
    if (!out[url] || url.startsWith("/books/")) continue;
    const links = related([id]);
    const world = WORLD.find(w => w.anchor === id);
    if (world) links.unshift({url:`/world-when/${world.slug}/`, title:`The world when ${world.phrase}`});
    if (links.length) out[url] = out[url].replace("</article>", `${more(links)}\n</article>`);
  }
  for (const entry of entries) {
    const { group, title, description, url, body, ids, css, js } = entry;
    const [name] = sections[group];
    const links = related(ids, group);
    if (group === "years-between" || group === "contemporaries") {
      // Keep one endpoint fixed so a reader can compare the next interval.
      for (const id of ids) {
        const peers = entries.filter(e => e.group === group && e.ids.includes(id));
        if (peers.length > 1) links.push(peers[(peers.indexOf(entry) + 1) % peers.length]);
      }
      if (ids.includes("giza")) links.push({url:"/world-when/the-pyramids-were-built/", title:"The world when the pyramids were built"});
    }
    const tool = {places:"place-explorer", maps:"place-explorer", timelines:"year-explorer", "years-between":"age-calculator"}[group];
    if (tool) links.push(resources.get(`/study-tools/${tool}/`));
    const schema = group === "tools" ? {
      "@context":"https://schema.org", "@type":"WebApplication", name:title, description, url:SITE + url,
      applicationCategory:"EducationalApplication", operatingSystem:"Any", isAccessibleForFree:true,
    } : article(title, description, url);
    const main = `<article><h1>${esc(title)}</h1>
      <p class="lede">${esc(description)}</p>${body.replace(/[ \t]+$/gm, "")}
      ${links.length ? more(links) : ""}<p class="cta"><a href="${root(group)}">${esc(name)} →</a></p></article>`;
    let snippet = group === "contemporaries" ? `${title} ${description}` : description;
    if (searchContext[group] && (description.length > 160 || description.length < 85)) {
      const first = description.split(/(?<=[.!?])\s/)[0];
      const summary = `${first} ${searchContext[group]}`;
      if (summary.length <= 160) snippet = summary;
    }
    out[url] = page({ url, title: `${title} | Bible History Chart`, description: snippet, main, css, js,
      crumbs: [library, [name, root(group)], [title, url]], schema: [schema] });
  }
  const filter = `<label class="study-search" hidden>Find a guide<input type="search" placeholder="Try Moses, Exodus, or Paul…" autocomplete="off"></label><p class="study-status" role="status"></p>`;
  const directory = (pages) => `<ul class="study-directory">${pages.map(({url,title}) => `<li><a href="${url}">${esc(title)}</a></li>`).join("")}</ul>`;
  const cards = [], groups = [];
  for (const [group, [name, intro, symbol]] of Object.entries(sections)) {
    const pages = entries.filter((e) => e.group === group);
    if (group === "lists") pages.push(...Object.entries(LISTS).map(([slug, title]) => ({title, url: `/lists/${slug}/`})));
    const url = root(group);
    const { title = name, description = intro, body = "", css, js = [] } = hubs[group] || {};
    cards.push(`<a href="${url}"><svg viewBox="0 0 240 80" aria-hidden="true"><use href="/eras.svg#${symbol}"/></svg><strong>${esc(name)}</strong><span>${esc(intro)}</span></a>`);
    const list = directory(pages);
    groups.push(`<section class="study-group"><h2><a href="${url}">${esc(name)}</a></h2>${list}</section>`);
    out[url] = page({ url, title: `${title} | Bible History Chart`, description, css, js: [...js, "library.js"], crumbs: [library, [name, url]],
      main: `<article><h1>${esc(title)}</h1><p class="lede">${esc(description)}</p>${body}${pages.length > 12 ? filter : ""}${list}</article>` });
  }
  const indexes = {people:"People", books:"Books", eras:"Eras", events:"Events", "world-when":"World history"};
  for (const [group, name] of Object.entries(indexes)) {
    const pages = Object.entries(out).filter(([url]) => url.startsWith(`/${group}/`) && url !== `/${group}/`);
    groups.push(`<section class="study-group"><h2><a href="/${group}/">${name}</a></h2><ul class="study-directory">${pages.map(([url, html]) => `<li><a href="${url}">${html.match(/<h1>(.*?)<\/h1>/)[1]}</a></li>`).join("")}</ul></section>`);
  }
  const intro = "Explore the Bible through maps, family trees, timelines, and printable charts. Choose a collection or search the guides below.";
  out[library[1]] = page({ url: library[1], title: "Bible Study Library | Bible History Chart", description: intro, js: ["library.js"], crumbs: [library],
    main: `<article><h1>Bible study library</h1><p class="lede">${intro}</p>${filter}<div class="study-collections">${cards.join("")}</div>
      <div class="study-results">${groups.join("")}</div>
      <h2>Chart indexes</h2><ul class="chips">${Object.entries(indexes).map(([slug,name]) => `<li><a href="/${slug}/">${name}</a></li>`).join("")}</ul>
      <p><a href="/methodology/">How we date events, choose sources, and handle corrections →</a></p></article>` });
};
