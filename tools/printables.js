module.exports = ({ add, ITEMS, esc, fmtRange, refLink }) => {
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
    <h2>Ten-minute lesson: who receives the blessing?</h2>
    <p>Give each pair a timeline and three slips of paper labeled “Abram,” “Peter,” and “Paul.” Place each slip beside the period in which the speaker or listener appears. Leave room to add a phrase from each reading.</p>
    <ol>
      <li>${refLink("Genesis 12:1–3")}: Abram is leaving his family. Which families does the promise reach? Write “all families” beside the call.</li>
      <li>${refLink("Acts 3:12–13")} and ${refLink("Acts 3:25–26")}: Who hears Peter repeat the promise in Jerusalem? Circle the word “first” in verse 26 and identify the people it describes.</li>
      <li>${refLink("Galatians 3:6–9")}: Which people does Paul include when he quotes the promise? Add “Gentiles” and draw a line back to Abram.</li>
    </ol>
    <p>Ask one partner to retell the three scenes in order and the other to explain the connecting line. The order follows the story, not a claim about when Acts and Galatians were written.</p>
    <h2>More free PDF printables</h2>
    <ul class="sheet-library">${sheets.map(([slug, name, info]) => `
      <li><a href="/downloads/${slug}.pdf" download>${esc(name)} <span>↓ PDF</span></a><small>${esc(info)}</small></li>`).join("")}</ul>
    <h2>How to read the dates</h2>
    <p>The timelines show sequence, not elapsed time. Early dates follow one traditional reading of the genealogies and 1 Kings 6:1. Other chronologies put the Exodus in the 1200s BC rather than 1446 BC. Scripture references point to the stories, not necessarily to calendar dates.</p>`,
    { ids: ["creation"], css: "printables.css", js: ["printables.js"] });

  const lessons = {
    "old-testament": ["call-abram", "Printable Old Testament Timeline", "Trace three journeys by one family",
      "Give each student a pencil and three colored arrows. Mark Abram’s move toward Canaan, Jacob’s move into Egypt, and Israel’s departure from Egypt. Write the reason for each move above the arrow. A return toward the same land can involve different people many generations later.",
      ["Genesis 12:1–5", "What does Abram know about the destination when he receives the call? Compare the wording of the command with the named destination in verse 5."],
      ["Genesis 46:1–7", "Why might Jacob hesitate to leave? Underline the reassurance about going down and the promise about coming back up."],
      ["Exodus 3:6–10", "Which three ancestors does God name to Moses? Label the departure arrow with the land described in verse 8, then compare it with Abram’s destination."]],
    "new-testament": ["pentecost", "Printable New Testament Timeline", "Follow the witnesses out of Jerusalem",
      "Write Jerusalem, Judea, Samaria, and the ends of the earth along the margin. Use the places in Acts 1:8 as a reading plan. Assign one reader to track who travels and another to track who hears the message. A city can receive visitors from far away before any local witness leaves it.",
      ["Acts 2:5–11", "Where are the listeners standing, and where do they come from? Put Jerusalem on the timeline and list three home regions beside it."],
      ["Acts 8:1–8", "What prompts the move into Judea and Samaria? Notice who stays behind in Jerusalem and who preaches in Samaria."],
      ["Acts 28:16–17", "Who comes to whom in Rome? Compare Paul’s restricted movements with the freedom to receive visitors in Acts 28:30–31. Why might a journey end while teaching continues?"]],
    "family-tree": ["abraham", "Printable Bible Family Tree: Abraham to David", "Find the branch that leads to David",
      "Start at David and work backward rather than following every child of Abraham. Give partners two pencils. Use one to trace David’s ancestors and the other to mark siblings. At Jacob, pause to distinguish Judah, the ancestor in this line, from Joseph, the focus of much of the closing story of Genesis.",
      ["Genesis 35:22–26", "Which mothers are named for Judah and Joseph? Write Leah and Rachel beside the two branches."],
      ["Genesis 38:27–30", "Which twins are born to Tamar? Look for Perez at the beginning of the list in Ruth rather than assuming both lines continue on this chart."],
      ["Ruth 4:13–22", "How many parent-child links connect Boaz to David? Count the lines, not the names: Boaz to Obed, Obed to Jesse, and Jesse to David make three."]],
    kings: ["division", "Printable Chart of the Kings of Israel and Judah", "Match a king to the neighboring throne",
      "Cover the dates in one kingdom’s column. Ask a partner to use the other kingdom’s reigns to place a ruler. Begin with the two kings in 2 Kings 1:17. Both can be called Jehoram or Joram. Label Ahab’s son with Israel and Jehoshaphat’s son with Judah before comparing dates.",
      ["1 Kings 12:16–21", "Who rules from Jerusalem after the split, and whom does Israel make king? Put Rehoboam and Jeroboam on separate lines."],
      ["2 Kings 3:1", "Whose eighteenth year dates the accession of Ahab’s son? Compare Jehoshaphat’s reign with the notice in 2 Kings 1:17. Some chronologies allow a father and son to share rule."],
      ["2 Kings 18:9–12", "Which two reigns date the fall of Samaria? The text matches Hezekiah’s sixth year to Hoshea’s ninth. The chart’s start around 715 BC for Hezekiah’s sole rule is later than Samaria’s fall. An earlier period of rule with Ahaz is one proposed explanation."]],
    prophets: ["isaiah", "Printable Timeline of Biblical Prophets", "Date the message from its opening lines",
      "Draw three columns on a spare sheet: ruler, place, and audience. Read the opening verses before looking at a prophet’s dates. Some openings give a whole succession of kings, while others locate a single vision. Mark a range with a bracket and a particular message with a dot.",
      ["Isaiah 1:1", "Which four kings does Isaiah name? Bracket their reigns as the setting of the visions about Judah and Jerusalem. The heading does not give Isaiah’s birthday."],
      ["Ezekiel 1:1–3", "What event starts the count of five years? Mark Jehoiachin’s exile, not the later destruction of Jerusalem, as the reference point."],
      ["Haggai 1:1–8", "Who is king, who is governor, and who is high priest? Put a dot in Darius’s second year and note the unfinished building that prompts the message."]],
    exodus: ["exodus", "Printable Exodus Route Map", "Separate the order of stops from their locations",
      "Trace the route in pencil. Number the places in the order the narrative names them, then use a dotted line for stretches whose modern location is uncertain. A firm sequence does not give us a modern road, the exact crossing point, or a distance to Mount Sinai.",
      ["Exodus 13:17–22", "Why avoid the shorter road through Philistine territory? Add the reason beside the departure rather than treating the detour as a copying error."],
      ["Exodus 15:22–27", "What distinguishes Marah from Elim? Use a cup for bitter water and a palm for the oasis, then retell the stops from the symbols."],
      ["Exodus 19:1–3", "Which place did Israel leave just before camping at Sinai? Find Rephidim in Exodus 17:1 and compare the third-month marker with the much longer wilderness period."]],
    paul: ["journey-1", "Paul’s Missionary Journeys: Printable Chart", "Distinguish the two Antiochs",
      "Mark Syrian Antioch with a house for the sending community and Pisidian Antioch with a speech bubble for the synagogue address. Add the regional name each time you write “Antioch.” Then follow the return leg in Acts 14:21–28 to see why a repeated city name need not mean a new mission.",
      ["Acts 13:1–5", "Who sends Barnabas and Saul out, and which island do they reach? Follow the move from the sending community through Seleucia to Cyprus."],
      ["Acts 13:13–16", "From which city do they travel inland to the other Antioch? Mark Perga before the synagogue speech."],
      ["Acts 27:1–3", "Who has custody of Paul at the beginning of the voyage to Italy? Compare the centurion’s role with the commissioning in Acts 13. Use a different color for travel as a prisoner."]],
    jesus: ["jesus", "Printable Timeline of the Life of Jesus", "Compare two accounts of one week",
      "Make a two-column reading key labeled Mark and John. Beside the entry into Jerusalem, the crucifixion, and the empty tomb, write a reference from each account. Keep the accounts in separate columns so details from one Gospel do not silently become claims about the other.",
      ["Mark 11:1–11", "What do the crowds spread on the road? Compare John 12:12–16. Which account explicitly names palm branches, and what does it say people do with them?"],
      ["Mark 15:21–26", "What task is Simon given? Compare John 19:16–19, which describes Jesus carrying the cross. Write down the action each writer actually mentions."],
      ["John 20:1–10", "Who runs to tell the others about the stone? Compare the visitors named in Mark 16:1–8. Circle Mary Magdalene in both columns."]],
    kids: ["noah", "Printable Bible Timeline for Kids", "Tell a story with three pictures",
      "For younger children, cover all but one drawing space. Read a short scene aloud twice. The first time, listen for a person. The second time, listen for something the child can draw. Use Noah as a practice round on scrap paper, then let children choose another story on the handout.",
      ["Genesis 6:14–16", "What is Noah told to make? Draw the ark before adding any animals."],
      ["Genesis 8:8–12", "What does the dove bring back on its second trip? Draw the olive leaf and ask what it tells Noah about the water."],
      ["Genesis 9:12–17", "What appears in the clouds? Draw the bow and name the living creatures included in the promise. Mix up the three drawings and ask a partner to put them back in order."]],
    "wall-chart": ["first-temple", "Printable Bible Timeline Wall Chart", "Put Jerusalem’s buildings on the wall",
      "For a tiled poster, use 100% tile scale and a small overlap. Check the preview, lay the pages out in rows, and match the printed edges before taping the backs. Leave space beside the poster for three removable labels: foundation, fire, and dedication.",
      ["1 Kings 6:37–38", "Which of Solomon’s regnal years belongs to the foundation label? Put the fourth year there and write the eleventh on a separate note for completion."],
      ["2 Kings 25:8–10", "What else burns when the Temple is destroyed? Place the fire label by Jerusalem’s fall and list two other buildings or groups of buildings."],
      ["Ezra 6:14–18", "Which king’s sixth year marks completion of the rebuilt Temple? Place the dedication label after the return. From 586 BC to about 516 BC is roughly seventy years, even if the labels sit close together."]],
  };
  sheets.forEach(([slug, name, info]) => {
    const [id, title, heading, activity, ...questions] = lessons[slug];
    const topic = ITEMS.find(item => item.id === id);
    add("printables", slug, title, info, `
      <a class="sheet-action" href="/downloads/${slug}.pdf" download>Download ${esc(name)} (PDF)</a>
      <p><a href="/downloads/${slug}.pdf">View the PDF before printing</a></p>
      <h2>${esc(heading)}</h2><p>${esc(activity)}</p>
      <h2>Questions for discussion</h2>
      <ol>${questions.map(([ref, question]) => `<li>${refLink(ref)}: ${esc(question)}</li>`).join("")}</ol>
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
    <h2>Make a four-event lesson on Acts 1–2</h2>
    <p>Choose “Clear,” then select the Last Supper, the crucifixion and resurrection, the ascension, and Pentecost. Title the page “From the table to Pentecost.” Ask students to number the events before looking up the passages. They share a chart year, so the printed dates alone cannot decide the order.</p>
    <p>${refLink("Acts 1:3–9")}: What happens during the forty days, and what are the disciples told to wait for? Draw a bracket from the resurrection to the ascension. Then read ${refLink("Acts 2:1–4")}. Which event comes after the bracket, and how does it answer the instruction to wait?</p>
    <p><a href="/printables/bible-timeline/">Browse ready-made PDF timelines and study sheets</a></p>`,
    { ids: ["creation"], css: "printables.css", js: ["printables.js"] });
};
