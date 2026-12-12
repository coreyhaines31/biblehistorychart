module.exports = ({ add, BY, ITEMS, fmtYear, yearsBetween, miniChart, esc, itemList, refLink }) => {
  const gaps = `adam noah|Genesis 5 counts generations by the father’s age at each son’s birth.
adam flood|Genesis 7:6 puts Noah’s age at 600 when the waters came.
adam abraham|Genesis 5 and 11 supply two genealogies joined by Noah and Shem.
adam moses|The first part depends on Genesis genealogies and the last on the length of Israel’s stay in Egypt.
adam jesus|Luke 3 traces Jesus’ ancestry back to Adam but does not assign calendar dates to the generations.
creation flood|The 1,656 years come from adding the ages in the Masoretic text of Genesis 5 and Noah’s age at the Flood.
creation babel|Genesis gives no year for the tower. Its placement among the post-Flood generations is illustrative.
creation jesus|The chart places Creation and Adam in the same year. Other chronologies start from different readings of Genesis.
noah abraham|The gap between births is shorter than Noah’s lifespan in Genesis 9:29.
noah moses|Noah belongs to the Flood narrative. Moses comes after the patriarchs and the stay in Egypt.
noah jesus|Matthew 24 compares the days of Noah with the coming of the Son of Man, without specifying an interval.
flood babel|Genesis 10–11 describes the nations and the tower but gives no elapsed time between these accounts.
flood abraham|Genesis 11 starts its count with Arphaxad two years after the Flood. Terah’s age at Abram’s birth is inferred.
flood exodus|This combines two independent assumptions: a continuous Genesis genealogy and an early Exodus.
flood jesus|The early endpoint varies by centuries between ancient textual traditions of Genesis.
babel abraham|The narrative moves from the scattering in Shinar to the family of Terah and the call of Abram.
abraham isaac|Genesis 21:5 gives Abraham’s age directly at Isaac’s birth.
abraham jacob|Add Abraham’s age at Isaac’s birth to Isaac’s age of 60 at the twins’ birth in Genesis 25:26.
abraham joseph|Joseph was already a man when his father Jacob brought the household to Egypt.
abraham moses|This compares births. The 430 years in Exodus 12:40 concern the sojourn, a different question.
abraham exodus|Counting from the call instead of the birth of Abraham shortens this interval by 75 years.
abraham david|Matthew 1 organizes the generations from Abraham to David. Here David’s date marks his accession.
abraham jesus|Matthew’s genealogy links the two through David, grouping generations rather than counting years.
call-abram exodus|The chart counts 430 years in Egypt alone. Other readings include the patriarchs’ time in Canaan in that total.
isaac jacob|Genesis 25:26 says Isaac was 60 when Esau and Jacob were born.
jacob to-egypt|Jacob gives his age to Pharaoh in Genesis 47:9.
jacob moses|Jacob entered Egypt late in life. Moses was born there generations later.
joseph moses|The interval from Joseph’s death is 110 years shorter than this birth-to-birth comparison.
joseph exodus|Genesis 50 records Joseph’s request about his bones, which Moses honors in Exodus 13:19.
to-egypt exodus|Exodus 12:40–41 gives 430 years. The Greek Pentateuch also includes time in Canaan.
moses exodus|Exodus 7:7 gives Moses’ age when he spoke to Pharaoh.
moses david|David began to rule at Hebron after the wilderness, the judges, and Saul’s reign.
moses jesus|Using the Exodus instead of Moses’ birth shortens the span by 80 years.
exodus jericho|Joshua 5:6 looks back on the wilderness generation as Israel enters Canaan.
exodus david|The interval includes the wilderness, settlement, judges, and the reign of Saul.
exodus first-temple|The early Exodus date is calculated from the 480th year in 1 Kings 6:1. It is not independent confirmation of that reading.
exodus jesus|A thirteenth-century Exodus would shorten this estimate by nearly two centuries.
jericho first-temple|Joshua places the crossing before the era of the judges. The dating of Jericho’s destruction remains contested.
saul david|David ruled Judah first. His recognition by all Israel followed seven and a half years later.
david solomon|First Kings 2:11 divides David’s forty years between Hebron and Jerusalem.
david jesus|The interval begins when David became king, about thirty years after his birth according to 2 Samuel 5:4.
solomon jesus|Solomon’s reign begins before construction of the Temple in his fourth year.
first-temple jerusalem-falls|Construction began in Solomon’s fourth year and took seven years. Counting from completion gives a shorter span.
first-temple second-temple|The later date marks the restart under Darius, not the first foundation work after the return. The interval includes the centuries when Solomon’s Temple stood.
division samaria-falls|The northern kingdom survived until Assyria captured its capital, Samaria.
samaria-falls jerusalem-falls|Assyria conquered the north. Babylon later took the southern capital and burned its Temple.
deport-605 cyrus-decree|The first deportation and the return decree are two possible markers for Jeremiah’s seventy years.
jerusalem-falls cyrus-decree|The time from the destruction to the decree is shorter than the full period of Babylonian dominance.
jerusalem-falls second-temple|The comparison ends when work resumed. Counting to the Temple’s completion instead gives about seventy years.
jerusalem-falls jesus|The return, the Second Temple, and the rise of Rome all fall within this interval.
ezra-return walls|Ezra 7 and Nehemiah 2 name the seventh and twentieth years of Artaxerxes. This reading takes both as Artaxerxes I.
ot-closes jesus|The “four hundred years” between the Old and New Testaments is a rounded description. This uses Malachi’s estimated ministry, not the date of canonization.
hanukkah jesus|The rededication is commemorated at the Feast of Dedication mentioned in John 10:22.
jesus crucifixion|The birth and crucifixion years are debated. AD 33 is another common date for the crucifixion.
jesus muhammad|This compares estimated births. Islamic tradition places the first revelations to Muhammad around AD 610.
crucifixion conversion|Acts places Stephen’s death and the persecution of the Jerusalem church before Paul’s encounter on the road to Damascus.
crucifixion temple-destroyed|The Roman siege ended the Temple sacrifices within a generation of Jesus’ ministry.
conversion journey-1|Acts describes Paul in Damascus, Jerusalem, Tarsus, and Antioch before the mission from Antioch.
pentecost revelation|The later dating of Revelation places it near the end of Domitian’s reign. An earlier date shortens the interval.`;
  const pairs = `adam noah|Genesis 5 puts Lamech between these generations: he was born before Adam died and later fathered Noah.
adam methuselah|Genesis 5 lists both men in the line through Seth but records no conversation between them.
adam enoch|Enoch is the seventh generation counting Adam. Genesis describes his walk with God rather than any encounter with Adam.
noah methuselah|Methuselah’s final year coincides with the Flood in this reckoning. Genesis does not say how he died.
noah shem|Genesis 7:13 explicitly places father and son together in the ark.
noah abraham|This depends on how Genesis 11 is read. No meeting is recorded, and other textual traditions separate their lives.
shem abraham|Later tradition sometimes identifies Shem with Melchizedek, but Genesis 14 does not make that identification.
shem isaac|The long post-Flood lifespans in Genesis 11 account for this result. Isaac’s stories never describe meeting Shem.
abraham isaac|Genesis 22 portrays the two traveling together to the mountain.
abraham jacob|Genesis 25 gives enough ages to compare them, even though it narrates Abraham’s death before the twins’ birth.
abraham job|Job’s wealth in livestock and family sacrifices suggest a patriarchal setting to some readers. His dates are illustrative only.
isaac ishmael|Genesis 25:9 names both brothers at their father’s burial in Machpelah.
isaac joseph|Joseph was Jacob’s son. The family chronology allows an overlap with his grandfather, but no meeting is narrated.
jacob joseph|Genesis 46:29 describes the reunion in Goshen after the long separation.
joseph moses|Exodus 1 begins with the passing of Joseph’s generation. Moses carries Joseph’s bones out of Egypt much later.
noah giza|The pyramid is an archaeological landmark. Synchronizing Egyptian dates with the Genesis genealogies is speculative.
abraham giza|The Great Pyramid was already standing in the period traditionally assigned to Abraham’s journey to Egypt.
moses aaron|Exodus 7:7 identifies Aaron as the older brother when the two speak to Pharaoh.
moses joshua|Exodus 24:13 describes Joshua accompanying Moses, and Deuteronomy 31 records the transfer of leadership.
joshua caleb|Numbers 14 singles out these two scouts for their confidence that Israel could enter the land.
samuel saul|First Samuel 10 describes Samuel anointing Saul. The royal bar covers the reign, not Saul’s full life.
samuel david|Samuel anointed David before David reigned (1 Samuel 16). The gap between bars does not imply they never met.
saul david|The reigns meet at a boundary, but 1 Samuel 18 describes David serving Saul years earlier.
david solomon|First Kings 1 describes Solomon’s anointing while David was still alive. These bars measure reigns.
elijah elisha|The ministry dates mark a handoff. First Kings 19 describes Elisha following Elijah before that transition.
elijah ahab|First Kings 18 brings prophet and king together during the drought and the confrontation on Carmel.
isaiah micah|Both prophetic books name Jotham, Ahaz, and Hezekiah. Micah 4 and Isaiah 2 share a vision of peace.
isaiah hezekiah|Isaiah 37 records an exchange during the Assyrian threat to Jerusalem.
isaiah hosea|Isaiah 1:1 and Hosea 1:1 name several of the same kings, though the prophets address different audiences.
jeremiah josiah|Jeremiah 1:2 places the start of his ministry in Josiah’s thirteenth year.
jeremiah daniel|Daniel 9:2 describes reading Jeremiah’s words about the seventy years rather than a personal meeting.
jeremiah ezekiel|Jeremiah sent a letter to the exiles. Ezekiel’s visions begin among those deported with Jehoiachin.
daniel ezekiel|Daniel is portrayed at court and Ezekiel among the exiles. The identity of the figure named in Ezekiel 14 is debated.
daniel nebuchadnezzar|Daniel 2 depicts the interpretation of the king’s dream. The chart follows the narrative setting, not a proposed date of composition.
ezra nehemiah|Nehemiah 8 places them together at the reading of the Law. Reconstructions of Ezra’s arrival vary.
jesus john-baptist|The Gospels describe their meeting at the Jordan. Luke 1 also links their families before either birth.
jesus paul|Paul describes an encounter with the risen Christ in 1 Corinthians 15. There is no clear record of a meeting during Jesus’ ministry.
jesus augustus|Luke 2 sets the birth narrative during Augustus’ reign. Its connection with the census under Quirinius is disputed.
jesus pilate|The Gospels place the trial of Jesus during Pilate’s governorship of Judea.
peter paul|Paul recalls visiting Peter in Jerusalem and challenging him in Antioch in Galatians 1–2.
paul barnabas|Acts 13–15 describes their work together and their later disagreement over John Mark.`;
  const studies = require("./content/comparison-studies");
  const names = {
    jesus: "Jesus", muhammad: "Muhammad", jacob: "Jacob", "ot-closes": "Malachi", "first-temple": "Solomon’s Temple",
    "second-temple": "the Second Temple", "jerusalem-falls": "Jerusalem’s fall", "samaria-falls": "Samaria’s fall",
    "to-egypt": "Jacob’s move to Egypt", division: "Israel’s division", "cyrus-decree": "Cyrus’s decree",
    jericho: "the fall of Jericho", crucifixion: "the crucifixion", conversion: "Paul’s conversion",
    "journey-1": "Paul’s first mission", "deport-605": "Daniel’s exile", hanukkah: "the first Hanukkah",
    pentecost: "Pentecost", revelation: "Revelation", "call-abram": "Abraham’s call", walls: "Nehemiah’s wall",
    "ezra-return": "Ezra’s return", flood: "the Flood", exodus: "the Exodus", babel: "Babel",
  };
  const name = i => names[i.id] || i.title;
  const anchors = {
    adam: "the creation of Adam", "ot-closes": "Malachi’s ministry", "first-temple": "the start of work on Solomon’s Temple",
    "second-temple": "the resumption of work on the Second Temple", "temple-destroyed": "Rome’s destruction of the Temple",
    "journey-1": "the start of Paul’s first mission", walls: "the rebuilding of Jerusalem’s walls", revelation: "the writing of Revelation",
  };
  const anchor = i => anchors[i.id] || (i.lane === "israel" ? `the start of ${name(i)}’s reign` :
    i.lane === "people" || i.id === "muhammad" ? `the birth of ${name(i)}` : name(i));
  const titles = {
    "jacob to-egypt": "How old was Jacob when he moved to Egypt?",
    "moses exodus": "How old was Moses at the Exodus?",
    "jesus crucifixion": "How old was Jesus at the crucifixion?",
    "jericho first-temple": "How long after Jericho did Solomon build the Temple?",
    "first-temple jerusalem-falls": "Solomon’s Temple: Years from Foundation to Destruction",
    "first-temple second-temple": "How many years separated the First and Second Temples?",
    "division samaria-falls": "How long did the northern kingdom of Israel last?",
    "samaria-falls jerusalem-falls": "How long after Samaria did Jerusalem fall?",
    "jerusalem-falls cyrus-decree": "How long after Jerusalem fell did Cyrus issue his decree?",
    "jerusalem-falls second-temple": "When did Temple work resume after Jerusalem fell?",
    "crucifixion conversion": "How long after the crucifixion was Paul converted?",
    "crucifixion temple-destroyed": "How long after the crucifixion did Rome destroy the Temple?",
    "conversion journey-1": "How long after conversion did Paul start his first mission?",
    "noah giza": "Was the Great Pyramid built in Noah’s lifetime?",
    "abraham giza": "Was the Great Pyramid built before Abraham?",
  };
  for (const [group, rows] of [["years-between", gaps], ["contemporaries", pairs]]) {
    const compare = group === "contemporaries";
    const readings = new Map(studies[group].split("\n").map(line => {
      const [ids, ...reading] = line.split("|");
      return [ids, reading];
    }));
    for (const row of rows.split("\n")) {
      const [ids, note] = row.split("|");
      const [passages, question, discussion] = readings.get(ids);
      const [a,b] = ids.split(" ").map(id => BY[id]);
      const start = Math.min(a.start,b.start), end = Math.max(a.end ?? a.start,b.end ?? b.start);
      const from = Math.max(a.start,b.start), to = Math.min(a.end ?? a.start,b.end ?? b.start);
      const title = titles[ids] || (compare ? `Were ${name(a)} and ${name(b)} contemporaries?` : `How many years between ${name(a)} and ${name(b)}?`);
      const [x,y] = compare ? [Math.min(from,to), Math.max(from,to)] : [a.start,b.start];
      const years = yearsBetween(x,y).toLocaleString("en-US");
      const answer = !compare ? `About ${years} years separate ${anchor(a)} (${fmtYear(x)}) and ${anchor(b)} (${fmtYear(y)}) on this timeline.`
        : from > to ? `The chart entries for ${name(a)} and ${name(b)} are about ${years} years apart, from ${fmtYear(x)} to ${fmtYear(y)}.`
        : from === to ? `The chart entries for ${name(a)} and ${name(b)} share one date: ${fmtYear(from)}.`
        : `The chart shows about ${years} years of overlap for ${name(a)} and ${name(b)}, from ${fmtYear(from)} to ${fmtYear(to)}.`;
      const sum = x < 0 && y > 0 ? `${-x} + ${y} − 1` : y < 0 ? `${-x} − ${-y}` : `${y} − ${x}`;
      const method = !compare ? "Count from the earlier starting year to the later one."
        : from > to ? "Measure the gap from the end of the earlier entry to the start of the later one."
        : from === to ? "At the chart’s resolution, a single shared year gives no duration in months."
        : "Start with the later of the two starting dates and stop at the earlier ending date.";
      const between = ITEMS.filter(i => i.lane === "events" && i.start > start && i.start < from && i.rank <= 2).sort((x,y) => x.start-y.start);
      const context = between.filter((_,i) => i % Math.ceil(between.length / 6) === 0);
      const reading = passages.split(";");
      const refs = [...new Set([a,b].flatMap(i => i.refs.slice(0,2)))].filter(ref => !reading.includes(ref));
      const body = `<p>${esc(note)}</p>${miniChart(start, end, [a,b], a.id, {minWidth:0})}
        <h2>How to count the years</h2>
        <p>${method} ${x === y ? "" : `<strong>${sum} = ${years} years.</strong>`} ${x < 0 && y > 0 ? "Subtract one because AD 1 follows 1 BC directly, with no year zero." : ""}</p>
        <h2>${esc(question)}</h2><p class="refs">${reading.map(refLink).join(" ")}</p>
        <p>${esc(discussion)}</p>
        <h2>${compare ? "What the dates represent" : "The two starting dates"}</h2>${itemList([a,b])}
        ${refs.length ? `<p class="refs">${refs.map(refLink).join(" ")}</p>` : ""}
        <aside class="note">${compare ? "Bars may show reigns or ministries rather than lifetimes. Dates alone cannot establish a meeting." : ""} ${a.start < -2200 ? "Early Genesis dates assume consecutive generations in the Masoretic text. Other traditions give different ages, and many readers do not treat these chapters as a calendar." : start < -1200 ? "This reconstruction uses an Exodus in 1446 BC. A later Exodus changes dates linked to it." : "Ancient dates are often approximate."}</aside>
        ${!compare && context.length ? `<h2>Along the way</h2>${itemList(context)}` : ""}
        <a href="/study-tools/${compare ? "contemporary-finder" : "years-between"}/?a=${a.id}&amp;b=${b.id}">Compare other dates →</a>`;
      add(group, `${a.id}-and-${b.id}`, title, answer, body, {ids:[a.id,b.id]});
    }
  }
};
