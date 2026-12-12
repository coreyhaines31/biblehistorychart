module.exports = ({ page, article, refLink }, crumbs) => {
  const [title, url] = crumbs.at(-1);
  const description = "How Bible History Chart compares Scripture with historical records, estimates disputed dates, maps ancient places, and handles corrections.";
  const main = `<article>
    <h1>${title}</h1>
    <p class="lede">A date on the chart can come from an inscription, a calculation, or a traditional reading of Scripture. Here’s how to tell the difference.</p>
    <h2>What a date means</h2>
    <p>Read the label before comparing two bars. A king’s bar usually shows his reign, a prophet’s may show his ministry, and a book’s may show when it was written. A single year can mark one recorded appearance. Two bars that overlap don’t establish that the people met.</p>
    <p>“c.” means approximately. A dashed outline flags a disputed date on the chart. Open the entry for alternative readings. The calculators use whole years: 1 BC is followed by AD 1, so only one year separates those labels.</p>
    <h2>How we place the Exodus</h2>
    <p>Our working chronology places the start of Solomon’s Temple in 966 BC. Reading the 480th year in ${refLink("1 Kings 6:1")} as a 480-year interval puts the Exodus at 1446 BC. That result depends on the starting date and how the number is read.</p>
    <p>Some scholars favor the 1200s BC, in part because ${refLink("Exodus 1:11")} names the city of Raamses. Others dispute the scale or historicity of the event. The <a href="/maps/exodus/">Exodus map</a> connects proposed landmarks. The crossing and Mount Sinai remain uncertain.</p>
    <h2>Why Genesis dates differ</h2>
    <p>The chart counts 430 years in Egypt following ${refLink("Exodus 12:40–41")}. The Greek Septuagint also includes time in Canaan. That choice changes the dates assigned to the patriarchs.</p>
    <p>For <a href="/timelines/creation-to-flood/">Creation through the Flood</a>, we add the ages in the Hebrew Masoretic text of Genesis 5 and Noah’s age in Genesis 7:6. Genesis 11 connects the later generations to Abraham. This assumes a continuous genealogy. Other textual traditions give different ages, and many interpreters do not read Genesis as a calendar. These dates represent a biblical chronology, not geological estimates of Earth’s age.</p>
    <h2>Historical and geographical sources</h2>
    <ul>
      <li>For <a href="/lists/kings-of-israel-and-judah/">Israel and Judah</a>, we follow Edwin R. Thiele’s <cite>The Mysterious Numbers of the Hebrew Kings</cite>. Shared reigns and different ways of counting a ruler’s first year explain some differences between charts.</li>
      <li>Egyptian dynasties follow Ian Shaw’s <cite>The Oxford History of Ancient Egypt</cite>. For Mesopotamia we use the conventional Middle Chronology. Early dates can vary by decades.</li>
      <li>Scripture links open the King James Version, except for Maccabees, which uses the Revised Standard Version. A passage supports the story or sequence even when the calendar year is inferred.</li>
      <li><a href="https://www.naturalearthdata.com/">Natural Earth</a> supplies the map outlines. Ancient boundaries are approximate. Where we cannot identify a site, as with <a href="/places/babel/">Babel</a>, nearby landmarks provide context without claiming an exact location.</li>
    </ul>
    <h2>Editorial standards and corrections</h2>
    <p>Bible History Chart is a free, open-source project inspired by Sebastian Adams’ 1871 chart. We distinguish a text’s account, later religious tradition, and independent historical evidence. On book pages, we separate the setting of a story from proposed dates of composition.</p>
    <p>To <a href="https://github.com/coreyhaines31/biblehistorychart/issues/new">report a correction</a>, include the page address, the claim in question, and a passage or published source. For a disputed date, explain the alternative chronology and which related dates would change. You can also <a href="https://github.com/coreyhaines31/biblehistorychart">inspect the source data and revision history</a>.</p>
  </article>`;
  return page({ url, title: `${title} | Bible History Chart`, description, crumbs, main, schema: [article(title, description, url)] });
};
