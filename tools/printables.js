module.exports = ({ add, ITEMS, esc, fmtRange }) => {
  const sheets = [
    ["old-testament", "Old Testament timeline", "From Genesis to Malachi, including the exile and return."],
    ["new-testament", "New Testament timeline", "Follow Jesus and the early church from Bethlehem to Patmos."],
    ["family-tree", "Bible family tree", "Trace Abraham’s descendants through the branches of Isaac and Jacob to David."],
    ["kings", "Kings of Israel & Judah", "Two royal successions with reigns and readings, including Queen Athaliah."],
    ["prophets", "Prophets timeline", "Place selected prophets before, during, and after the Babylonian exile."],
    ["exodus", "Exodus map", "A schematic route with a Scripture key. The crossing and Sinai sites are uncertain."],
    ["paul", "Paul’s missionary journeys", "Trace three missions from Antioch and the voyage to Rome in Acts."],
    ["jesus", "Life of Jesus timeline", "Read through the Gospels from the announcement to Mary to the ascension."],
    ["kids", "Bible timeline for kids", "Eight stories with spaces to draw a picture for each one."],
    ["wall-chart", "Bible timeline wall chart", "A 24 × 36 inch poster. Print at full size or tile it across sheets using your PDF reader’s poster setting."]
  ];
  add("printables", "bible-timeline", "Printable Bible Timeline",
    "Download a free printable Bible timeline PDF, from Creation to the early church, plus ten study sheets and charts. No account or email needed.", `
    <a class="sheet-action" href="/downloads/bible-timeline.pdf" download>Download Bible timeline (PDF)</a>
    <p>For a one-page handout, choose portrait and “Fit” on US Letter or A4 paper. Want fewer events or a different title? <a href="/study-tools/printable-timeline/">Customize your own timeline</a>.</p>
    <h2>More free PDF printables</h2>
    <ul class="sheet-library">${sheets.map(([slug, name, info]) => `
      <li><a href="/downloads/${slug}.pdf" download>${esc(name)} <span>↓ PDF</span></a><small>${esc(info)}</small></li>`).join("")}</ul>
    <h2>How to read the dates</h2>
    <p>The timelines show sequence, not elapsed time. Early dates follow one traditional reading of the genealogies and 1 Kings 6:1. Other chronologies put the Exodus in the 1200s BC rather than 1446 BC. Scripture references point to the stories, not necessarily to calendar dates.</p>`,
    { ids: ["creation"], css: "printables.css", js: ["printables.js"] });

  const topics = ["call-abram", "pentecost", "abraham", "division", "isaiah", "exodus", "journey-1", "jesus", "noah", "first-temple"];
  sheets.forEach(([slug, name, info], i) => {
    const topic = ITEMS.find(item => item.id === topics[i]);
    add("printables", slug, `Printable ${name}`, info, `
      <a class="sheet-action" href="/downloads/${slug}.pdf" download>Download ${esc(name)} (PDF)</a>
      <p><a href="/downloads/${slug}.pdf">View the PDF before printing</a></p>
      <h2>On the interactive chart</h2><p><a href="/#${topic.id}">${esc(topic.title)} · ${fmtRange(topic)}</a></p><p>${esc(topic.text)}</p>
      <p><a href="/study-tools/printable-timeline/">Make a custom timeline</a> with your own selection of events.</p>`, {ids:[topic.id], css:"printables.css"});
  });

  // Keep the narrative order of events that share a year in the chart.
  const order = ["last-supper", "crucifixion", "ascension", "pentecost"];
  const events = ITEMS.filter(i => i.lane === "events").sort((a, b) => a.start - b.start || order.indexOf(a.id) - order.indexOf(b.id));
  const oldEnd = events.findIndex(i => i.id === "ot-closes");
  const newStart = events.findIndex(i => i.id === "nativity");
  const rows = events.map((i, index) => `
    <li><label><input type="checkbox" value="${i.id}" data-group="${index <= oldEnd ? "old" : index >= newStart ? "new" : "between"}"${i.rank === 1 ? " checked" : ""}>
      <span class="sheet-date">${esc(fmtRange(i))}</span><strong>${esc(i.title)}</strong><small>${esc(i.refs[0])}</small></label></li>`).join("");
  add("tools", "printable-timeline", "Printable Bible Timeline Maker",
    "Choose events, add a title, and print your own Bible timeline with Scripture references. Customize and download it for free, right in your browser.", `
    <noscript>Enable JavaScript to customize, or <a href="/downloads/bible-timeline.pdf">download the free Bible timeline PDF</a>.</noscript>
    <form id="sheet-maker" hidden>
      <label for="sheet-name">Timeline title</label>
      <input id="sheet-name" maxlength="48" value="Bible timeline">
      <fieldset><legend>Start with a selection</legend>
        <div class="sheet-buttons">${[["main", "Highlights"], ["old", "Old Testament"], ["new", "New Testament"], ["all", "All"], ["none", "Clear"]].map(([key, label]) => `<button type="button" data-select="${key}">${label}</button>`).join("")}</div>
      </fieldset>
      <p>Check the events to include below. Choose “Save as PDF” in the print dialog for a paginated file, or download a single scalable SVG chart.</p>
      <div class="sheet-buttons"><button type="button" class="sheet-action" id="sheet-print">Print / Save PDF</button><button type="button" id="sheet-save">Download SVG</button></div>
      <p role="status" id="sheet-count"></p>
    </form>
    <section id="sheet-preview">
      <h2>Bible timeline</h2>
      <ol>${rows}</ol>
      <small>Dates are estimates, not to scale. Early dates follow a traditional chronology; the Exodus and other dates are disputed. “c.” means approximately. • BibleHistoryChart.org</small>
    </section>
    <p><a href="/printables/bible-timeline/">Browse ready-made PDF timelines and study sheets</a></p>`,
    { ids: ["creation"], css: "printables.css", js: ["printables.js"] });
};
