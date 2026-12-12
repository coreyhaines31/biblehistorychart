// Register everything first so articles can point to related guides across collections.
module.exports = (ctx) => {
  const { out, page, article, esc, href, BY, LISTS } = ctx;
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
  for (const id of Object.keys(BY)) {
    const url = href(id);
    if (!out[url]) continue;
    const links = related([id]);
    if (links.length) out[url] = out[url].replace("</article>", `${more(links)}\n</article>`);
  }
  for (const { group, title, description, url, body, ids, css, js } of entries) {
    const [name] = sections[group];
    const links = related(ids, group);
    const main = `<article><h1>${esc(title)}</h1>
      <p class="lede">${esc(description)}</p>${body.replace(/[ \t]+$/gm, "")}
      ${links.length ? more(links) : ""}<p class="cta"><a href="${root(group)}">${esc(name)} →</a></p></article>`;
    out[url] = page({ url, title: `${title} | Bible History Chart`, description, main, css, js,
      crumbs: [library, [name, root(group)], [title, url]], schema: [article(title, description, url)] });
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
      <h2>Chart indexes</h2><ul class="chips">${Object.entries(indexes).map(([slug,name]) => `<li><a href="/${slug}/">${name}</a></li>`).join("")}</ul></article>` });
};
