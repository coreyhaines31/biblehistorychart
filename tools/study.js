module.exports = ({add, entries, BOOKS, BY, esc, refLink}) => {
  const calculator = (slug, title, intro, fields, help) => add("tools", slug, title, intro, `
    <div class="study-form" data-tool="${slug}" hidden>${fields}<output aria-live="polite"></output></div>
    <noscript>Enable JavaScript to calculate results, or use the <a href="/years-between/">written comparisons</a>.</noscript>
    <div id="matches"></div><aside class="note">${help}</aside>`, {js:["data.js","study.js"]});
  const select = (label,id) => `<label>${label}<select id="${id}"></select></label>`;
  const year = n => `<div class="study-year"><label>Year<input type="number" id="year" min="1" required value="${n}"></label><label>Era<select id="era"><option>BC</option><option>AD</option></select></label></div>`;
  calculator("years-between", "Bible timeline calculator", "Choose two chart entries to count the years between their starting dates.", select("From", "a") + select("To", "b"),
    `The calendar goes directly from 1 BC to AD 1. For a king, the chart usually starts at accession. For a prophet, it may start with the first recorded message. <a href="/years-between/">See worked examples</a>.`);
  calculator("contemporary-finder", "Biblical contemporary finder", "Compare two chart entries, then see which biblical figures lived or worked during the first period.", select("First entry", "a") + select("Compare with", "b"),
    `The chart shows a mixture of lifetimes, reigns, and periods of activity. A shared year does not prove two people met. <a href="/contemporaries/">Read the comparisons</a>.`);
  calculator("age-calculator", "Biblical age calculator", "Estimate someone’s age in a given year. Try Moses at the Exodus or Noah at the Flood.", select("Person", "a") + year(1446),
    `Only people with a birth or creation year and a lifespan on the chart are included. The calculation uses whole years, without birthdays. Compare ${refLink("Exodus 7:7")} or ${refLink("Genesis 7:6")}. Early Genesis dates depend on how the genealogies are read.`);
  calculator("year-explorer", "A year in Bible history", "Enter a year to see events, people, and civilizations around the world at that point on the timeline.", year(586),
    "Dates are often approximate. A range includes its first and last years, so both rulers can appear in a transition year.");

  const places = entries.filter(e => ["places","maps"].includes(e.group));
  const topics = [...new Set(places.flatMap(e => e.ids))].map(id => BY[id]).sort((a,b) => a.title.localeCompare(b.title));
  add("tools", "place-explorer", "Bible place explorer", "Find maps and places by name, or choose a person or event to see its geographical connections.", `
    <div class="study-form" data-tool="place-explorer" hidden><label>Search places and maps<input type="search" id="place" placeholder="Try Jerusalem"></label>
    <label>Connected to<select id="topic"><option value="">All people and events</option>${topics.map(i => `<option value="${i.id}">${esc(i.title)}</option>`).join("")}</select></label><output></output></div>
    <ul class="study-directory">${places.map(e => `<li data-topics="${e.ids.join(" ")}"><a href="${e.url}">${esc(e.title)}</a></li>`).join("")}</ul>`, {js:["study.js"]});

  const plan = {
    "Origins and patriarchs": "genesis job",
    "Egypt to Canaan": "exodus leviticus numbers deuteronomy joshua",
    "Judges and the monarchy": "judges ruth 1-samuel 2-samuel 1-chronicles psalms 1-kings proverbs ecclesiastes song-of-songs",
    "Divided kingdoms and the prophets": "2-kings 2-chronicles jonah amos hosea isaiah micah nahum zephaniah habakkuk jeremiah",
    "Exile and return": "lamentations obadiah ezekiel daniel ezra haggai zechariah esther nehemiah joel malachi",
    "Four accounts of Jesus": "matthew mark luke john",
    "The early church and its letters": "acts james galatians 1-thessalonians 2-thessalonians 1-corinthians 2-corinthians romans ephesians philippians colossians philemon 1-timothy titus 1-peter 2-timothy 2-peter hebrews jude 1-john 2-john 3-john revelation",
  };
  add("tools", "chronological-reading-plan", "Chronological Bible reading plan", "Read all 66 books by historical setting, one book at a time. Check off each book as you finish it.", `
    <div class="study-form" data-tool="plan" hidden><output></output><small>Progress stays in this browser.</small></div>
    <p>This is a whole-book plan. Parallel accounts revisit the same period, and letters follow Acts for context. Job’s setting and Joel’s date are uncertain. Select a book’s guide for other views.</p>
    ${Object.entries(plan).map(([title,slugs]) => `<h2>${title}</h2><ul class="plain study-plan">${slugs.split(" ").map(slug => {
      const book = BOOKS.find(b => b.slug === slug);
      return `<li><label><input type="checkbox" value="${slug}">${esc(book.name)}</label> <a href="/books/${slug}/">Study guide</a> · ${refLink(book.name + " 1")}</li>`;
    }).join("")}</ul>`).join("")}`, {js:["study.js"]});
};
