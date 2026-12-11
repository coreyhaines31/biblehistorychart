/*
 * Timeline data. Years are numbers: negative = BC, positive = AD.
 * Each item: id, lane, title, start, end (omit for a single moment),
 * rank (1 shows at every zoom, 2 at middle zoom, 3 only close up),
 * refs (Scripture references), text, approx (true = "c."), disputed (note).
 */

const RANGE = { start: -4250, end: 750 };

const LANES = [
  { id: "events",  name: "Events of the Bible",  color: "#6b2417" },
  { id: "people",  name: "Patriarchs, Prophets & Apostles", color: "#4a3b28" },
  { id: "israel",  name: "Israel",               color: "#4f7d3f" },
  { id: "judah",   name: "Judah & the Jews",     color: "#7b5e2a" },
  { id: "neighbors", name: "Canaan & Israel’s Neighbors", color: "#8a7a4a" },
  { id: "egypt",   name: "Egypt",                color: "#c8962e" },
  { id: "assyria", name: "Assyria",              color: "#a33b2b" },
  { id: "babylon", name: "Sumer, Akkad & Babylon", color: "#3d5a8c" },
  { id: "persia",  name: "Media & Persia",       color: "#6e4a85" },
  { id: "greece",  name: "Greece",               color: "#2e7f86" },
  { id: "rome",    name: "Rome",                 color: "#8c1d3a" },
  { id: "religion", name: "World Religions",     color: "#a0457a" },
  { id: "europe",  name: "Europe",               color: "#4f63a8" },
  { id: "africa",  name: "Africa",               color: "#a0612b" },
  { id: "southasia", name: "India & South Asia", color: "#d4893a" },
  { id: "eastasia", name: "China & East Asia",   color: "#b03a48" },
  { id: "americas", name: "The Americas",        color: "#3f8a6b" },
  { id: "oceania", name: "Australia & the Pacific", color: "#2a8fb0" },
];

const ERAS = [
  { title: "Primeval History",            start: -4114, end: -2166, color: "#b9a37a" },
  { title: "The Patriarchs",              start: -2166, end: -1876, color: "#a7a065" },
  { title: "Israel in Egypt",             start: -1876, end: -1446, color: "#c8962e" },
  { title: "Exodus & Wilderness",         start: -1446, end: -1406, color: "#b5763a" },
  { title: "Conquest & Judges",           start: -1406, end: -1050, color: "#8f9a5a" },
  { title: "United Kingdom",              start: -1050, end: -931,  color: "#4f7d3f" },
  { title: "Divided Kingdom",             start: -931,  end: -586,  color: "#6f7a45" },
  { title: "Exile",                       start: -586,  end: -538,  color: "#3d5a8c" },
  { title: "Return & Persian Period",     start: -538,  end: -332,  color: "#6e4a85" },
  { title: "Greek & Maccabean Period",    start: -332,  end: -63,   color: "#2e7f86" },
  { title: "Roman Judea & New Testament", start: -63,   end: 100,   color: "#8c1d3a" },
  { title: "Early Church & Late Antiquity", start: 100, end: 622,  color: "#5f6f8f" },
  { title: "Rise of Islam",               start: 622,   end: 750,   color: "#a0457a" },
];

const NOTE = {
  primeval: "Computed from the ages in the Hebrew (Masoretic) text of Genesis 5 and 11, counting back from Abraham c. 2166 BC. Ussher, followed by Adams’ 1871 chart, dates these about 110 years later; the Greek Septuagint’s longer ages push them centuries earlier. Many interpreters read Genesis 1–11 as not intended to give a chronology at all.",
  patriarchs: "Follows the “early” Exodus date (1446 BC) plus 430 years in Egypt (Exodus 12:40). With a 13th-century Exodus, or with the Septuagint’s reading of 215 years in Egypt, the patriarchs move later by one to three centuries.",
  exodus: "1446 BC comes from 1 Kings 6:1 (480 years before Solomon’s 4th year, 966 BC). Many scholars prefer c. 1270–1260 BC under Ramesses II, because Exodus 1:11 names the store city Rameses; others doubt a large-scale Exodus altogether.",
  judges: "Judges gives the length of each judge’s rule, but several overlapped in different regions. These dates are rough placements, not fixed points.",
  thiele: "Regnal dates follow Edwin Thiele’s chronology, which ties the kings to Assyrian eclipse-dated records. Other systems differ by a few years, mostly over co-regencies (overlapping reigns of father and son).",
  egypt: "Conventional Egyptian dates (after Shaw, Oxford History of Ancient Egypt). Before 664 BC they are approximate and differ between experts by decades, and by a century or more in the earliest periods.",
  middle: "Mesopotamian dates before c. 1400 BC follow the “middle chronology”. The low and high chronologies shift them by 50–100 years.",
};

const ITEMS = [];
function lane(laneId) {
  return (id, title, start, end, rank, refs, text, extra = {}) =>
    ITEMS.push({ id, lane: laneId, title, start, end: end ?? null, rank, refs: refs || [], text, ...extra });
}

/* ───────────── Events of the Bible ───────────── */
const ev = lane("events");
ev("creation", "Creation", -4114, null, 1, ["Genesis 1–2"],
  "God creates the heavens and the earth, and makes man and woman in his image. Genesis 3 follows with the Fall.",
  { approx: true, disputed: NOTE.primeval + " Geology and cosmology date the earth to about 4.5 billion years and the universe to about 13.8 billion." });
ev("flood", "The Flood", -2458, null, 1, ["Genesis 6–9"],
  "God judges a violent world with a flood; Noah, his family, and the animals are saved in the ark, and God makes a covenant never again to destroy the earth by water.",
  { approx: true, disputed: NOTE.primeval + " Ussher dates the Flood to 2348 BC. Scholars debate whether the account describes a global or a regional flood." });
ev("babel", "Tower of Babel", -2300, null, 2, ["Genesis 11:1–9", "Genesis 10:25"],
  "Humanity builds a city and tower at Shinar; God confuses their language and scatters them. Genesis 10:25 says the earth was divided in the days of Peleg.",
  { approx: true, disputed: "Placed loosely in the lifetime of Peleg. The text gives no date." });
ev("call-abram", "Call of Abram", -2091, null, 1, ["Genesis 12:1–9"],
  "At 75, Abram leaves Haran for Canaan on God’s promise: “in thee shall all families of the earth be blessed.”",
  { approx: true, disputed: NOTE.patriarchs });
ev("covenant", "Covenant with Abraham", -2081, null, 3, ["Genesis 15", "Genesis 17"],
  "God makes a covenant with Abram, promising land and descendants as many as the stars; circumcision becomes its sign.",
  { approx: true, disputed: NOTE.patriarchs });
ev("sodom", "Sodom & Gomorrah destroyed", -2067, null, 3, ["Genesis 18–19"],
  "Abraham pleads for Sodom; the cities of the plain are destroyed and Lot escapes.",
  { approx: true, disputed: NOTE.patriarchs });
ev("isaac-offered", "Binding of Isaac", -2050, null, 3, ["Genesis 22"],
  "Abraham is tested on Mount Moriah and God provides a ram in place of Isaac.",
  { approx: true, disputed: NOTE.patriarchs });
ev("to-egypt", "Jacob’s family goes to Egypt", -1876, null, 2, ["Genesis 46–47"],
  "During famine, Jacob and seventy of his household settle in Goshen under Joseph’s protection.",
  { approx: true, disputed: NOTE.patriarchs });
ev("exodus", "The Exodus", -1446, null, 1, ["Exodus 12–14", "1 Kings 6:1"],
  "After the ten plagues and the first Passover, Moses leads Israel out of Egypt and through the Red Sea.",
  { disputed: NOTE.exodus });
ev("sinai", "Law given at Sinai", -1446, null, 2, ["Exodus 19–24"],
  "At Mount Sinai God gives the Ten Commandments and makes his covenant with Israel; the tabernacle is built.",
  { disputed: NOTE.exodus });
ev("jericho", "Crossing the Jordan; Jericho falls", -1406, null, 2, ["Joshua 3–6"],
  "After forty years in the wilderness, Israel crosses the Jordan under Joshua and Jericho’s walls fall.",
  { disputed: NOTE.exodus + " Excavations at Jericho are also read in conflicting ways." });
ev("ark-taken", "Ark captured by the Philistines", -1070, null, 3, ["1 Samuel 4–6"],
  "Israel is defeated at Aphek, Eli’s sons die, and the ark of the covenant is taken to Philistia, then returned.",
  { approx: true, disputed: NOTE.judges });
ev("saul-anointed", "Saul anointed king", -1050, null, 2, ["1 Samuel 8–10"],
  "Israel asks for a king “like all the nations”; Samuel anoints Saul of Benjamin.", { approx: true });
ev("david-goliath", "David and Goliath", -1025, null, 3, ["1 Samuel 17"],
  "The shepherd David kills the Philistine champion in the Valley of Elah.", { approx: true });
ev("jerusalem-taken", "David takes Jerusalem", -1003, null, 2, ["2 Samuel 5:1–10"],
  "David captures the Jebusite city and makes Jerusalem his capital; he later brings the ark there.", { approx: true });
ev("davidic-covenant", "Covenant with David", -995, null, 3, ["2 Samuel 7", "Psalm 89"],
  "God promises David a house and a throne established forever.", { approx: true });
ev("first-temple", "Solomon’s Temple built", -966, -959, 1, ["1 Kings 6", "1 Kings 8", "2 Chronicles 3–7"],
  "Begun in Solomon’s fourth year and finished in seven years, the Temple on Mount Moriah becomes the center of Israel’s worship.");
ev("division", "The kingdom divides", -931, null, 1, ["1 Kings 12"],
  "Rehoboam refuses to lighten the people’s burdens; ten northern tribes follow Jeroboam, leaving Judah and Benjamin to the house of David.",
  { disputed: NOTE.thiele });
ev("carmel", "Elijah on Mount Carmel", -860, null, 3, ["1 Kings 18"],
  "Elijah challenges the prophets of Baal; fire falls from heaven on the LORD’s altar.", { approx: true });
ev("samaria-falls", "Fall of Samaria", -722, null, 1, ["2 Kings 17"],
  "Assyria takes Samaria after a three-year siege and deports the northern tribes. The Kingdom of Israel ends.",
  { disputed: "722 or 723 BC. Shalmaneser V began the siege; his successor Sargon II claimed the conquest." });
ev("hezekiah-siege", "Sennacherib besieges Jerusalem", -701, null, 2, ["2 Kings 18–19", "Isaiah 36–37"],
  "Assyria ravages Judah, but Jerusalem is spared; Sennacherib’s own annals say he shut Hezekiah up “like a bird in a cage” without claiming the city.");
ev("josiah-reform", "Josiah’s reform", -622, null, 3, ["2 Kings 22–23", "2 Chronicles 34–35"],
  "The Book of the Law is found in the Temple; Josiah renews the covenant and purges idolatry.");
ev("deport-605", "Daniel taken to Babylon", -605, null, 3, ["Daniel 1:1–7", "2 Kings 24:1"],
  "Nebuchadnezzar takes noble youths, Daniel among them, to Babylon.");
ev("deport-597", "Jehoiachin and Ezekiel exiled", -597, null, 3, ["2 Kings 24:10–17", "Ezekiel 1:1–3"],
  "Babylon takes Jerusalem, carries off King Jehoiachin, the Temple treasures, and 10,000 captives.");
ev("jerusalem-falls", "Fall of Jerusalem; Temple burned", -586, null, 1, ["2 Kings 25", "Jeremiah 52", "Lamentations 1"],
  "After an 18-month siege, Nebuchadnezzar’s army breaches Jerusalem, burns Solomon’s Temple, and deports the people to Babylon.",
  { disputed: "586 or 587 BC, depending on how Judah’s regnal years are counted." });
ev("cyrus-decree", "Decree of Cyrus; first return", -538, null, 1, ["Ezra 1", "2 Chronicles 36:22–23", "Isaiah 44:28"],
  "Cyrus of Persia allows the Jews to return and rebuild the Temple. About 50,000 return under Sheshbazzar and Zerubbabel.");
ev("second-temple", "Second Temple built", -520, -516, 2, ["Ezra 5–6", "Haggai 1–2", "Zechariah 4"],
  "Urged on by Haggai and Zechariah, the returned exiles finish the Temple in Darius’ sixth year.",
  { disputed: "Completed 516 or 515 BC." });
ev("purim", "Esther and the first Purim", -479, -473, 3, ["Esther 2:16–17", "Esther 9"],
  "Esther becomes queen of Xerxes and saves her people from Haman’s plot.", { approx: true });
ev("ezra-return", "Ezra returns to Jerusalem", -458, null, 3, ["Ezra 7–10"],
  "The scribe Ezra leads a second return in Artaxerxes’ seventh year and teaches the Law.",
  { disputed: "Most date Ezra to 458 BC (Artaxerxes I); some to 398 BC (Artaxerxes II)." });
ev("walls", "Jerusalem’s walls rebuilt", -445, null, 2, ["Nehemiah 1–6"],
  "Nehemiah, cupbearer to Artaxerxes, rebuilds the walls in 52 days despite opposition.");
ev("ot-closes", "Malachi; the Old Testament closes", -430, null, 2, ["Malachi 1", "Malachi 4"],
  "The last of the prophets. About four centuries pass before the New Testament.", { approx: true });
ev("desecration", "Temple desecrated by Antiochus IV", -167, null, 2, ["Daniel 11:31", "1 Maccabees 1"],
  "The Seleucid king sets up an altar to Zeus in the Temple, the “abomination that maketh desolate”, and bans Jewish practice, sparking the Maccabean revolt.");
ev("hanukkah", "Temple rededicated (Hanukkah)", -164, null, 2, ["1 Maccabees 4:36–59", "John 10:22"],
  "Judas Maccabeus recaptures and cleanses the Temple; the Feast of Dedication remembers it.");
ev("herod-temple", "Herod begins rebuilding the Temple", -20, null, 3, ["John 2:20"],
  "Herod the Great begins a vast rebuilding of the Temple and its courts, still unfinished in Jesus’ day.", { approx: true });
ev("nativity", "Birth of Jesus", -5, null, 1, ["Matthew 1–2", "Luke 2"],
  "Jesus is born in Bethlehem in the days of Herod the King.",
  { approx: true, disputed: "Matthew places the birth before Herod’s death, usually dated 4 BC, so c. 6–4 BC. Our “AD” count comes from a 6th-century monk’s miscalculation. The census under Quirinius (Luke 2:2) is debated." });
ev("baptism", "Jesus baptized by John", 28, null, 3, ["Matthew 3", "Luke 3:1–23"],
  "Jesus begins his ministry in the fifteenth year of Tiberius.",
  { approx: true, disputed: "Tiberius’ 15th year is AD 28/29; some count from his co-regency, giving AD 26/27." });
ev("crucifixion", "Crucifixion & Resurrection", 30, null, 1, ["Matthew 26–28", "Mark 14–16", "Luke 22–24", "John 18–21"],
  "Jesus is crucified under Pontius Pilate at Passover and rises on the third day.",
  { disputed: "AD 30 or AD 33. Both fit a Friday Passover under Pilate (AD 26–36)." });
ev("pentecost", "Pentecost; the church begins", 30, null, 2, ["Acts 2"],
  "The Holy Spirit is poured out in Jerusalem; Peter preaches and about 3,000 believe.",
  { disputed: "Fifty days after the crucifixion, so AD 30 or 33." });
ev("stephen", "Stephen martyred", 33, null, 3, ["Acts 7"], "The first Christian martyr is stoned; persecution scatters the church.", { approx: true });
ev("conversion", "Paul’s conversion", 34, null, 3, ["Acts 9", "Galatians 1:13–18"], "Saul of Tarsus meets the risen Jesus on the road to Damascus.", { approx: true });
ev("journey-1", "Paul’s first journey", 46, 48, 3, ["Acts 13–14"], "With Barnabas to Cyprus and Galatia.", { approx: true });
ev("council", "Council of Jerusalem", 49, null, 3, ["Acts 15", "Galatians 2"], "The apostles decide Gentile believers need not be circumcised.", { approx: true });
ev("journey-2", "Paul’s second journey", 49, 52, 3, ["Acts 15:36–18:22"], "Through Asia Minor into Europe: Philippi, Thessalonica, Athens, Corinth.", { approx: true });
ev("journey-3", "Paul’s third journey", 53, 57, 3, ["Acts 18:23–21:16"], "Three years in Ephesus; letters to Corinth and Rome.", { approx: true });
ev("paul-rome", "Paul a prisoner in Rome", 60, 62, 3, ["Acts 27–28"], "After shipwreck on Malta, Paul spends two years under house arrest in Rome.", { approx: true });
ev("temple-destroyed", "Temple destroyed by Rome", 70, null, 1, ["Matthew 24:1–2", "Luke 21:20–24"],
  "Titus’ legions take Jerusalem and burn Herod’s Temple, as Jesus had foretold.");
ev("revelation", "John writes Revelation", 95, null, 2, ["Revelation 1:9–11"],
  "Exiled on Patmos, John receives the visions of Revelation.",
  { approx: true, disputed: "Most date it c. AD 95 under Domitian; some to the late 60s under Nero." });

/* ───────────── People ───────────── */
const pe = lane("people");
const pv = { approx: true, disputed: NOTE.primeval };
pe("adam", "Adam", -4114, -3184, 1, ["Genesis 2–3", "Genesis 5:1–5"], "The first man, formed from the dust; lived 930 years.", pv);
pe("seth", "Seth", -3984, -3072, 3, ["Genesis 4:25–26", "Genesis 5:3–8"], "Born when Adam was 130, in place of Abel; lived 912 years.", pv);
pe("enosh", "Enosh", -3879, -2974, 3, ["Genesis 5:6–11"], "“Then began men to call upon the name of the LORD.” Lived 905 years.", pv);
pe("kenan", "Kenan", -3789, -2879, 3, ["Genesis 5:9–14"], "Lived 910 years.", pv);
pe("mahalalel", "Mahalalel", -3719, -2824, 3, ["Genesis 5:12–17"], "Lived 895 years.", pv);
pe("jared", "Jared", -3654, -2692, 3, ["Genesis 5:15–20"], "Lived 962 years.", pv);
pe("enoch", "Enoch", -3492, -3127, 3, ["Genesis 5:18–24", "Hebrews 11:5"], "“Enoch walked with God: and he was not; for God took him.” 365 years.", pv);
pe("methuselah", "Methuselah", -3427, -2458, 2, ["Genesis 5:21–27"], "The longest life in Scripture, 969 years; by these figures he dies in the year of the Flood.", pv);
pe("lamech", "Lamech", -3240, -2463, 3, ["Genesis 5:25–31"], "Father of Noah; lived 777 years.", pv);
pe("noah", "Noah", -3058, -2108, 1, ["Genesis 6–9"], "Builder of the ark; lived 950 years, 350 of them after the Flood.", pv);
pe("shem", "Shem", -2556, -1956, 3, ["Genesis 10:21–31", "Genesis 11:10–11"], "Son of Noah, ancestor of the Semitic peoples; by these figures he outlives Abraham.", pv);
pe("peleg", "Peleg", -2357, -2118, 3, ["Genesis 10:25", "Genesis 11:16–19"], "“In his days was the earth divided.”", pv);
pe("terah", "Terah", -2236, -2031, 3, ["Genesis 11:24–32"], "Father of Abram; leaves Ur of the Chaldees for Haran.", pv);
const pp = { approx: true, disputed: NOTE.patriarchs };
pe("abraham", "Abraham", -2166, -1991, 1, ["Genesis 11:26–25:11", "Romans 4", "Hebrews 11:8–19"], "Father of the faithful; called from Ur to Canaan; lived 175 years.", pp);
pe("isaac", "Isaac", -2066, -1886, 2, ["Genesis 21–35"], "The son of promise, born when Abraham was 100; lived 180 years.", pp);
pe("jacob", "Jacob (Israel)", -2006, -1859, 2, ["Genesis 25–50"], "Renamed Israel; father of the twelve tribes; dies in Egypt at 147.", pp);
pe("job", "Job", -2100, -1900, 2, ["Job 1–2", "Job 38–42", "Ezekiel 14:14", "James 5:11"], "A blameless man of Uz who loses everything, wrestles with God over suffering, and is restored; lives 140 years after his trials (Job 42:16).", { approx: true, disputed: "The book of Job gives no date. Many readers place Job in the age of the patriarchs, about 2100–1800 BC, because he offers sacrifices himself as head of his family, measures wealth in livestock, lives about 200 years, and never mentions the Exodus or the Law. Jewish tradition variously makes him a contemporary of Abraham, Jacob, or Moses. Most scholars date the writing of the book much later, between the 7th and 4th centuries BC, and some read it as a wisdom story rather than history." });
pe("joseph", "Joseph", -1915, -1805, 2, ["Genesis 37–50"], "Sold into Egypt, raised to rule under Pharaoh; saves his family from famine.", pp);
pe("moses", "Moses", -1526, -1406, 1, ["Exodus 2–40", "Deuteronomy 34"], "Prophet and lawgiver who led Israel out of Egypt; dies at 120 on Mount Nebo.", { disputed: NOTE.exodus });
pe("aaron", "Aaron", -1529, -1407, 3, ["Exodus 4:14–16", "Numbers 20:22–29"], "Moses’ elder brother and Israel’s first high priest.", { disputed: NOTE.exodus });
pe("joshua", "Joshua", -1500, -1390, 2, ["Joshua 1–24"], "Moses’ successor; leads the conquest and divides the land; dies at 110.", { approx: true, disputed: NOTE.exodus });
const pj = { approx: true, disputed: NOTE.judges };
pe("othniel", "Othniel", -1367, -1327, 3, ["Judges 3:7–11"], "First judge; delivers Israel from Cushan-rishathaim.", pj);
pe("ehud", "Ehud", -1309, -1229, 3, ["Judges 3:12–30"], "The left-handed judge who kills Eglon of Moab.", pj);
pe("deborah", "Deborah", -1209, -1169, 3, ["Judges 4–5"], "Prophetess and judge; with Barak defeats Sisera.", pj);
pe("gideon", "Gideon", -1162, -1122, 3, ["Judges 6–8"], "Routs the Midianites with 300 men.", pj);
pe("ruth", "Ruth", -1100, null, 3, ["Ruth 1–4"], "The Moabite widow whose loyalty makes her great-grandmother of David.", pj);
pe("samson", "Samson", -1075, -1055, 3, ["Judges 13–16"], "Nazirite judge of great strength who fights the Philistines.", pj);
pe("samuel", "Samuel", -1105, -1015, 2, ["1 Samuel 1–25"], "Last judge and first of the great prophets; anoints Saul and David.", pj);
pe("nathan", "Nathan", -1000, null, 3, ["2 Samuel 7", "2 Samuel 12"], "Prophet who confronts David over Bathsheba.", { approx: true });
pe("elijah", "Elijah", -875, -848, 2, ["1 Kings 17–2 Kings 2"], "Prophet against Ahab and Baal worship; taken up in a whirlwind.", { approx: true });
pe("elisha", "Elisha", -848, -797, 3, ["2 Kings 2–13"], "Elijah’s successor, with a double portion of his spirit.", { approx: true });
pe("jonah", "Jonah", -785, null, 3, ["Jonah 1–4", "2 Kings 14:25"], "Sent to preach to Nineveh in the days of Jeroboam II.", { approx: true });
pe("amos", "Amos", -760, null, 3, ["Amos 1:1"], "Herdsman of Tekoa who preaches justice to the north.", { approx: true });
pe("hosea", "Hosea", -755, -715, 3, ["Hosea 1:1"], "Prophet to Israel whose marriage pictures God’s faithful love.", { approx: true });
pe("isaiah", "Isaiah", -740, -681, 2, ["Isaiah 1:1", "Isaiah 6", "Isaiah 53"], "Prophet in Jerusalem under four kings; foretells the Servant and the Messiah.", { approx: true });
pe("micah", "Micah", -735, -700, 3, ["Micah 1:1", "Micah 5:2"], "Foretells the ruler from Bethlehem.", { approx: true });
pe("jeremiah", "Jeremiah", -627, -580, 2, ["Jeremiah 1:1–3", "Jeremiah 31:31–34"], "The weeping prophet of Judah’s fall and the new covenant.", { approx: true });
pe("ezekiel", "Ezekiel", -593, -571, 3, ["Ezekiel 1:1–3", "Ezekiel 37"], "Priest-prophet among the exiles in Babylon.");
pe("daniel", "Daniel", -605, -536, 2, ["Daniel 1–12"], "Statesman and seer at the courts of Babylon and Persia.", { approx: true });
pe("zerubbabel", "Zerubbabel", -538, -515, 3, ["Ezra 3", "Haggai 1–2"], "Davidic governor who leads the rebuilding of the Temple.", { approx: true });
pe("haggai", "Haggai & Zechariah", -520, null, 3, ["Haggai 1:1", "Zechariah 1:1"], "Prophets who stir the people to finish the Temple.");
pe("esther", "Esther", -479, null, 3, ["Esther 2"], "Jewish queen of Xerxes.", { approx: true });
pe("nehemiah", "Nehemiah", -445, -432, 3, ["Nehemiah 1–13"], "Governor of Judah who rebuilds the walls.");
pe("john-baptist", "John the Baptist", -6, 29, 3, ["Luke 1", "Matthew 3", "Matthew 14:1–12"], "Forerunner of Jesus; beheaded by Herod Antipas.", { approx: true });
pe("jesus", "Jesus of Nazareth", -5, 30, 1, ["Matthew 1–28", "John 1:1–18"], "Born in Bethlehem, raised in Nazareth; his ministry, death, and resurrection are the center of the New Testament.",
  { approx: true, disputed: "Born c. 6–4 BC; crucified AD 30 or 33." });
pe("mary", "Mary", -20, 45, 3, ["Luke 1–2", "John 19:25–27", "Acts 1:14"], "Mother of Jesus.", { approx: true, disputed: "Her birth and death dates are unknown." });
pe("peter", "Peter", -1, 64, 2, ["Matthew 16:13–19", "Acts 2", "John 21"], "Fisherman, leading apostle, preacher at Pentecost; tradition says he was crucified in Rome under Nero.",
  { approx: true, disputed: "Birth unknown; death c. AD 64–68." });
pe("james", "James, brother of Jesus", 1, 62, 3, ["Acts 15:13–21", "Galatians 1:19", "James 1"], "Leader of the Jerusalem church; stoned in AD 62 according to Josephus.", { approx: true });
pe("paul", "Paul", 5, 65, 2, ["Acts 9–28", "Romans 1:1", "2 Timothy 4:6–8"], "Pharisee turned apostle to the Gentiles; wrote thirteen letters of the New Testament.",
  { approx: true, disputed: "Born c. AD 5; executed in Rome c. AD 64–67." });
pe("john-apostle", "John the Apostle", 6, 100, 3, ["John 21:20–24", "Revelation 1:9"], "The beloved disciple; by tradition the last apostle to die, at Ephesus.", { approx: true });

/* ───────────── Israel ───────────── */
const is = lane("israel");
is("sojourn", "Israelites in Egypt", -1876, -1446, 1, ["Genesis 46", "Exodus 1", "Exodus 12:40–41"],
  "Jacob’s descendants multiply in Goshen and are later enslaved.",
  { disputed: "430 years by the Hebrew text of Exodus 12:40. The Septuagint counts the patriarchs’ time in Canaan in that total, leaving 215 years in Egypt. " + NOTE.exodus });
is("wilderness", "Forty years in the wilderness", -1446, -1406, 2, ["Numbers 14:26–35", "Deuteronomy 1–3"], "A generation wanders in the wilderness before entering Canaan.", { disputed: NOTE.exodus });
is("conquest", "Conquest of Canaan", -1406, -1375, 2, ["Joshua 1–12"], "Joshua leads campaigns in the center, south, and north of Canaan.", { approx: true, disputed: NOTE.exodus });
is("judges", "Rule of the Judges", -1375, -1050, 1, ["Judges 2:16–19", "Judges 21:25"], "“In those days there was no king in Israel.” Cycles of apostasy, oppression, and deliverance.", { approx: true, disputed: NOTE.judges });
is("united", "United Kingdom", -1050, -931, 1, ["1 Samuel 8", "1 Kings 11:42"], "All twelve tribes under Saul, David, and Solomon.");
is("saul", "Saul", -1050, -1010, 2, ["1 Samuel 9–31", "Acts 13:21"], "First king of Israel.",
  { approx: true, disputed: "The numbers in 1 Samuel 13:1 are damaged in the Hebrew text; 40 years comes from Acts 13:21." });
is("david", "David", -1010, -970, 1, ["1 Samuel 16–2 Samuel 24", "1 Kings 2:11"], "Shepherd, psalmist, and king; reigned 7½ years at Hebron and 33 in Jerusalem.");
is("solomon", "Solomon", -970, -931, 1, ["1 Kings 1–11", "2 Chronicles 1–9"], "Builder of the Temple, famed for wisdom; his heavy taxes split the kingdom.");
is("northern", "Kingdom of Israel (north)", -931, -722, 1, ["1 Kings 12", "2 Kings 17"], "Ten tribes with capitals at Shechem, Tirzah, then Samaria. Nineteen kings in nine dynasties; none is called good.", { disputed: NOTE.thiele });
const nk = (id, title, s, e, rank, refs, text) => is(id, title, s, e, rank, refs, text, { disputed: NOTE.thiele });
nk("jeroboam1", "Jeroboam I", -931, -910, 2, ["1 Kings 12:20–14:20"], "Sets up golden calves at Bethel and Dan.");
nk("nadab", "Nadab", -910, -909, 3, ["1 Kings 15:25–31"], "Killed by Baasha.");
nk("baasha", "Baasha", -909, -886, 3, ["1 Kings 15:27–16:7"], "Wars with Asa of Judah.");
nk("elah", "Elah", -886, -885, 3, ["1 Kings 16:8–14"], "Murdered while drunk.");
nk("zimri", "Zimri", -885, null, 3, ["1 Kings 16:9–20"], "Reigns seven days.");
nk("omri", "Omri", -885, -874, 3, ["1 Kings 16:16–28"], "Founds Samaria; Assyrian records call Israel “the house of Omri”.");
nk("ahab", "Ahab", -874, -853, 2, ["1 Kings 16:29–22:40"], "With Jezebel promotes Baal worship; opposed by Elijah. Fights Assyria at Qarqar.");
nk("ahaziah-i", "Ahaziah (Israel)", -853, -852, 3, ["1 Kings 22:51–2 Kings 1:18"], "Son of Ahab.");
nk("joram-i", "Joram (Israel)", -852, -841, 3, ["2 Kings 3", "2 Kings 9:14–26"], "Killed by Jehu.");
nk("jehu", "Jehu", -841, -814, 2, ["2 Kings 9–10"], "Wipes out Ahab’s house; shown bowing to Shalmaneser III on the Black Obelisk.");
nk("jehoahaz-i", "Jehoahaz (Israel)", -814, -798, 3, ["2 Kings 13:1–9"], "Oppressed by Aram.");
nk("jehoash-i", "Jehoash (Israel)", -798, -782, 3, ["2 Kings 13:10–25"], "Defeats Amaziah of Judah.");
nk("jeroboam2", "Jeroboam II", -793, -753, 2, ["2 Kings 14:23–29"], "Restores Israel’s borders; a prosperous age condemned by Amos.");
nk("zechariah-k", "Zechariah", -753, null, 3, ["2 Kings 15:8–12"], "Reigns six months.");
nk("shallum", "Shallum", -752, null, 3, ["2 Kings 15:13–15"], "Reigns one month.");
nk("menahem", "Menahem", -752, -742, 3, ["2 Kings 15:16–22"], "Pays tribute to Pul (Tiglath-Pileser III).");
nk("pekahiah", "Pekahiah", -742, -740, 3, ["2 Kings 15:23–26"], "Assassinated by Pekah.");
nk("pekah", "Pekah", -752, -732, 3, ["2 Kings 15:27–31", "Isaiah 7"], "Allies with Aram against Judah; rival reign overlaps Menahem’s.");
nk("hoshea", "Hoshea", -732, -722, 2, ["2 Kings 17:1–6"], "Last king of Israel; rebels against Assyria.");
is("samaria-resettled", "Samaria resettled by Assyria", -720, null, 3, ["2 Kings 17:24–41"], "Assyria brings in peoples from Babylon and elsewhere; their descendants become the Samaritans.", { approx: true });

/* ───────────── Judah ───────────── */
const ju = lane("judah");
ju("southern", "Kingdom of Judah", -931, -586, 1, ["1 Kings 12", "2 Kings 25"], "Judah and Benjamin under the house of David, with Jerusalem as capital; twenty rulers in one dynasty.", { disputed: NOTE.thiele });
const sk = (id, title, s, e, rank, refs, text) => ju(id, title, s, e, rank, refs, text, { disputed: NOTE.thiele });
sk("rehoboam", "Rehoboam", -931, -913, 2, ["1 Kings 12–14", "2 Chronicles 10–12"], "Solomon’s son, under whom the kingdom splits.");
sk("abijah", "Abijah", -913, -911, 3, ["1 Kings 15:1–8", "2 Chronicles 13"], "Defeats Jeroboam.");
sk("asa", "Asa", -911, -870, 2, ["1 Kings 15:9–24", "2 Chronicles 14–16"], "A reforming king who removes idols.");
sk("jehoshaphat", "Jehoshaphat", -872, -848, 2, ["1 Kings 22", "2 Chronicles 17–20"], "Godly king who allies with Ahab.");
sk("jehoram-j", "Jehoram (Judah)", -853, -841, 3, ["2 Kings 8:16–24"], "Marries Ahab’s daughter Athaliah.");
sk("ahaziah-j", "Ahaziah (Judah)", -841, null, 3, ["2 Kings 8:25–29", "2 Kings 9:27"], "Killed by Jehu.");
sk("athaliah", "Athaliah", -841, -835, 3, ["2 Kings 11"], "Queen who seizes the throne; the only non-Davidic ruler of Judah.");
sk("joash-j", "Joash (Judah)", -835, -796, 3, ["2 Kings 11–12"], "Hidden as an infant; repairs the Temple.");
sk("amaziah", "Amaziah", -796, -767, 3, ["2 Kings 14:1–20"], "Defeats Edom, then is beaten by Israel.");
sk("uzziah", "Uzziah (Azariah)", -792, -740, 2, ["2 Chronicles 26", "Isaiah 6:1"], "Long, strong reign; struck with leprosy. “In the year that king Uzziah died I saw also the Lord.”");
sk("jotham", "Jotham", -750, -735, 3, ["2 Kings 15:32–38"], "Co-regent during his father’s leprosy.");
sk("ahaz", "Ahaz", -735, -715, 3, ["2 Kings 16", "Isaiah 7"], "Turns to Assyria for help against Israel and Aram.");
sk("hezekiah", "Hezekiah", -715, -686, 2, ["2 Kings 18–20", "Isaiah 36–39"], "Reformer who trusts God when Sennacherib invades; digs the Siloam tunnel.");
sk("manasseh", "Manasseh", -697, -642, 2, ["2 Kings 21", "2 Chronicles 33"], "Judah’s longest and most idolatrous reign; later repents.");
sk("amon", "Amon", -642, -640, 3, ["2 Kings 21:19–26"], "Assassinated by his servants.");
sk("josiah", "Josiah", -640, -609, 2, ["2 Kings 22–23"], "The great reformer; killed by Pharaoh Necho at Megiddo.");
sk("jehoahaz-j", "Jehoahaz (Judah)", -609, null, 3, ["2 Kings 23:31–34"], "Deposed by Necho after three months.");
sk("jehoiakim", "Jehoiakim", -609, -598, 3, ["2 Kings 23:34–24:7", "Jeremiah 36"], "Burns Jeremiah’s scroll.");
sk("jehoiachin", "Jehoiachin", -598, -597, 3, ["2 Kings 24:8–17", "2 Kings 25:27–30"], "Exiled to Babylon; Babylonian ration tablets name him.");
sk("zedekiah", "Zedekiah", -597, -586, 2, ["2 Kings 24:18–25:7", "Jeremiah 39"], "Last king of Judah; rebels against Babylon.");
ju("exile", "Exile in Babylon", -586, -538, 1, ["Psalm 137", "Jeremiah 29:10"], "Seventy years of captivity foretold by Jeremiah, counted from 605 or 586 BC.");
ju("yehud", "Persian province of Judah", -538, -332, 1, ["Ezra 1–6", "Nehemiah 5:14"], "A small temple-centered province under Persian governors.");
ju("ptolemaic-judea", "Judea under the Ptolemies", -301, -198, 2, ["Daniel 11:5–15"], "Ruled from Alexandria; the Septuagint translation is made.");
ju("seleucid-judea", "Judea under the Seleucids", -198, -167, 2, ["Daniel 11:16–35"], "Antioch takes Judea; pressure to adopt Greek ways grows.");
ju("maccabees", "Maccabean revolt", -167, -160, 2, ["1 Maccabees 2–9", "Daniel 11:32"], "Mattathias and his son Judas Maccabeus lead the revolt against Antiochus IV.");
ju("hasmonean", "Hasmonean kingdom", -140, -37, 1, ["1 Maccabees 13–16"], "Jewish independence under the Maccabees’ descendants, until Roman interference and Herod.");
ju("herod", "Herod the Great", -37, -4, 1, ["Matthew 2", "Luke 1:5"], "Rome’s client king; great builder; orders the killing of Bethlehem’s infants.",
  { disputed: "Death usually dated 4 BC; some argue 1 BC." });
ju("archelaus", "Archelaus", -4, 6, 3, ["Matthew 2:22"], "Rules Judea until Rome deposes him.");
ju("antipas", "Herod Antipas", -4, 39, 3, ["Luke 3:1", "Luke 23:6–12", "Mark 6:14–29"], "Tetrarch of Galilee; beheads John the Baptist.");
ju("judaea-province", "Roman province of Judaea", 6, 66, 2, ["Luke 3:1"], "Governed by Roman prefects and procurators.");
ju("pilate", "Pontius Pilate", 26, 36, 2, ["Matthew 27", "John 18–19"], "Prefect of Judaea who sentences Jesus. An inscription found at Caesarea names him.");
ju("agrippa1", "Herod Agrippa I", 41, 44, 3, ["Acts 12"], "Kills James son of Zebedee; dies at Caesarea.");
ju("revolt", "First Jewish Revolt", 66, 73, 1, ["Luke 21:20–24"], "Ends with Jerusalem’s destruction in AD 70 and the fall of Masada.");
ju("masada", "Fall of Masada", 73, null, 3, [], "The last rebel stronghold falls.", { disputed: "AD 73 or 74." });
ju("bar-kokhba", "Bar Kokhba revolt", 132, 135, 2, [], "Final Jewish revolt; Hadrian bars Jews from Jerusalem.");
ju("mishnah", "Mishnah compiled", 200, null, 3, [], "Judah ha-Nasi gathers the oral law of the rabbis into the Mishnah, the foundation of rabbinic Judaism.", { approx: true });
ju("talmud", "Babylonian Talmud completed", 500, null, 3, [], "The rabbis of Babylonia complete the Talmud, commentary on the Mishnah that shapes Judaism to this day.", { approx: true, disputed: "Its final editing ran through the 6th century and later." });
ju("jerusalem-637", "Arab conquest of Jerusalem", 637, null, 2, [], "Caliph Umar takes Jerusalem from the Byzantines and lets Jews live in the city again.", { disputed: "637 or 638." });
ju("dome", "Dome of the Rock built", 691, null, 3, [], "The Umayyad caliph Abd al-Malik builds the Dome of the Rock on the Temple Mount.", { approx: true });

/* ───────────── Egypt ───────────── */
const eg = lane("egypt");
const ex = { approx: true, disputed: NOTE.egypt };
eg("predynastic", "Predynastic Egypt", -4000, -3100, 2, [], "Farming villages along the Nile grow into the kingdoms of Upper and Lower Egypt.", ex);
eg("early-dyn", "Early Dynastic Period", -3100, -2686, 1, [], "Narmer (Menes) unites Upper and Lower Egypt; hieroglyphic writing appears.", ex);
eg("old-kingdom", "Old Kingdom", -2686, -2181, 1, [], "The age of the pyramids, ruled from Memphis.", ex);
eg("giza", "Great Pyramid of Giza", -2560, null, 2, [], "Built for Khufu of the 4th Dynasty.", ex);
eg("fip", "First Intermediate Period", -2181, -2055, 2, [], "Central rule collapses; rival dynasties at Herakleopolis and Thebes.", ex);
eg("middle-kingdom", "Middle Kingdom", -2055, -1650, 1, ["Genesis 12:10–20", "Genesis 41"], "Egypt reunited under Theban kings. On the early chronology, Abraham’s visit and Joseph’s rise fall in this age.", ex);
eg("hyksos", "Hyksos & Second Intermediate", -1650, -1550, 2, [], "Semitic-speaking rulers from Canaan control the Nile Delta.", ex);
eg("new-kingdom", "New Kingdom", -1550, -1069, 1, ["Exodus 1:8"], "Egypt’s imperial age: Thutmose III, Akhenaten, Tutankhamun, Ramesses II. A “new king which knew not Joseph” is often placed here.", ex);
eg("thutmose3", "Thutmose III", -1479, -1425, 3, [], "Warrior pharaoh who campaigns in Canaan. On the early Exodus date, a candidate for the pharaoh of the oppression.", ex);
eg("akhenaten", "Akhenaten; Amarna letters", -1353, -1336, 3, [], "Worships the sun-disk Aten alone. His archive of letters from Canaanite kings mentions the Habiru.", ex);
eg("ramesses2", "Ramesses II", -1279, -1213, 2, ["Exodus 1:11"], "The great builder; on the late Exodus date, the pharaoh of the Exodus.", ex);
eg("merneptah", "Merneptah Stele", -1208, null, 3, [], "The earliest mention of “Israel” outside the Bible, as a people in Canaan.", { approx: true });
eg("tip", "Third Intermediate Period", -1069, -664, 1, ["1 Kings 3:1", "1 Kings 14:25–26"], "Divided Egypt. Shishak (Shoshenq I) raids Jerusalem in Rehoboam’s fifth year.", ex);
eg("shishak", "Shishak raids Judah", -925, null, 3, ["1 Kings 14:25–26", "2 Chronicles 12"], "Shoshenq I lists conquered towns of Judah and Israel on a temple wall at Karnak.", { approx: true });
eg("late-period", "Late Period", -664, -332, 1, ["2 Kings 23:29", "Jeremiah 46"], "Saite revival under Psamtik and Necho II, who kills Josiah; then Persian conquest in 525 BC.");
eg("ptolemies", "Ptolemaic Egypt", -305, -30, 1, ["Daniel 11:5–15"], "Greek dynasty founded by Alexander’s general Ptolemy; the “king of the south” of Daniel 11. Ends with Cleopatra.");
eg("roman-egypt", "Roman & Byzantine Egypt", -30, 641, 2, ["Matthew 2:13–15"], "Rome’s granary and the holy family’s refuge; later a center of early Christianity and monasticism.");
eg("arab-egypt", "Arab rule", 641, 750, 2, [], "Arab armies take Egypt from the Byzantines; Arabic and Islam gradually spread.");

/* ───────────── Assyria ───────────── */
const as = lane("assyria");
as("old-assyria", "Old Assyrian city-state", -2025, -1750, 2, [], "Assur trades tin and textiles with Anatolia.", { approx: true, disputed: NOTE.middle });
as("middle-assyria", "Middle Assyrian kingdom", -1363, -1056, 2, [], "Assyria becomes a great power under Ashur-uballit and Tiglath-Pileser I.", { approx: true });
as("neo-assyria", "Neo-Assyrian Empire", -911, -609, 1, ["2 Kings 15–19", "Isaiah 10:5", "Nahum 1–3"], "The first great Near Eastern empire; destroys Israel and humbles Judah.");
as("shalmaneser3", "Shalmaneser III", -859, -824, 3, [], "Fights Ahab at Qarqar (853 BC); receives Jehu’s tribute.");
as("qarqar", "Battle of Qarqar", -853, null, 3, [], "Ahab sends 2,000 chariots against Assyria; a fixed date that anchors Israel’s chronology.");
as("tiglath", "Tiglath-Pileser III (Pul)", -745, -727, 2, ["2 Kings 15:19, 29", "2 Kings 16:7–10"], "Rebuilds Assyrian power; deports Galilee.");
as("sargon2", "Sargon II", -722, -705, 3, ["Isaiah 20:1"], "Claims the conquest of Samaria.");
as("sennacherib", "Sennacherib", -705, -681, 2, ["2 Kings 18–19"], "Invades Judah; killed by his sons.");
as("esarhaddon", "Esarhaddon", -681, -669, 3, ["2 Kings 19:37", "Ezra 4:2"], "Conquers Egypt.");
as("ashurbanipal", "Ashurbanipal", -669, -631, 3, ["Ezra 4:10"], "Collects the great library of Nineveh.");
as("nineveh-falls", "Fall of Nineveh", -612, null, 1, ["Nahum 3", "Zephaniah 2:13"], "Babylonians and Medes sack Assyria’s capital, as Nahum foretold.");

/* ───────────── Mesopotamia / Babylon ───────────── */
const ba = lane("babylon");
const mx = { approx: true, disputed: NOTE.middle };
ba("uruk", "Uruk period; writing invented", -4000, -3100, 2, [], "The first cities in Sumer; cuneiform writing appears c. 3200 BC.", { approx: true });
ba("sumer", "Sumerian city-states", -2900, -2334, 1, ["Genesis 10:10"], "Ur, Uruk, Lagash, and Kish. Shinar in Genesis.", mx);
ba("akkad", "Akkadian Empire", -2334, -2154, 1, [], "Sargon of Akkad builds the first empire.", mx);
ba("ur3", "Third Dynasty of Ur", -2112, -2004, 2, ["Genesis 11:31"], "Sumerian revival; the great ziggurat of Ur. Abraham’s Ur.", mx);
ba("old-babylon", "Old Babylonian Empire", -1894, -1595, 1, [], "Amorite dynasty of Babylon, sacked by the Hittites.", mx);
ba("hammurabi", "Hammurabi’s law code", -1754, null, 2, [], "One of the oldest written law codes.", mx);
ba("kassite", "Kassite Babylon", -1595, -1155, 2, [], "Long, stable foreign dynasty.", mx);
ba("neo-babylon", "Neo-Babylonian Empire", -626, -539, 1, ["2 Kings 24–25", "Daniel 1–5", "Habakkuk 1:6"], "The Chaldeans destroy Assyria and Jerusalem.");
ba("nebuchadnezzar", "Nebuchadnezzar II", -605, -562, 1, ["2 Kings 24–25", "Daniel 2–4"], "Conquers Judah and builds the Babylon of the Hanging Gardens and the Ishtar Gate.");
ba("carchemish", "Battle of Carchemish", -605, null, 3, ["Jeremiah 46:2"], "Babylon defeats Egypt for mastery of Syria and Canaan.");
ba("belshazzar", "Belshazzar’s feast", -539, null, 3, ["Daniel 5"], "The writing on the wall; Babylon falls to Cyrus that night.");

/* ───────────── Persia ───────────── */
const pr = lane("persia");
pr("media", "Kingdom of the Medes", -678, -550, 2, ["2 Kings 17:6"], "Medes help destroy Assyria; Israelite exiles are settled in their cities.", { approx: true });
pr("achaemenid", "Persian Empire", -550, -330, 1, ["Ezra", "Nehemiah", "Esther", "Daniel 6"], "The largest empire yet, from India to Egypt; tolerant of local religions.");
pr("cyrus", "Cyrus the Great", -559, -530, 1, ["Isaiah 45:1", "Ezra 1:1–4"], "Called God’s “anointed” by Isaiah; takes Babylon in 539 BC. The Cyrus Cylinder records his policy of return.");
pr("cambyses", "Cambyses II", -530, -522, 3, [], "Conquers Egypt.");
pr("darius1", "Darius I", -522, -486, 2, ["Ezra 6", "Haggai 1:1"], "Confirms the Temple decree; defeated by Athens at Marathon.");
pr("xerxes", "Xerxes I (Ahasuerus)", -486, -465, 2, ["Esther 1:1"], "Invades Greece; husband of Esther.");
pr("artaxerxes1", "Artaxerxes I", -465, -424, 2, ["Ezra 7", "Nehemiah 2:1"], "Sends Ezra and Nehemiah.");
pr("darius3", "Darius III", -336, -330, 3, [], "Last Persian king, defeated by Alexander.");
pr("parthia", "Parthian Empire", -247, 224, 2, ["Acts 2:9"], "Iranian rivals of Rome; “Parthians and Medes” hear Peter at Pentecost.");
pr("sasanian", "Sasanian Empire", 224, 651, 1, [], "A Persian dynasty with Zoroastrianism as its state faith, Rome’s great rival until the Arab conquest.");

/* ───────────── Greece ───────────── */
const gr = lane("greece");
gr("minoan", "Minoan Crete", -2700, -1450, 2, ["Amos 9:7"], "Palace civilization of Knossos; Caphtor, homeland of the Philistines.", { approx: true });
gr("mycenae", "Mycenaean Greece", -1600, -1100, 2, [], "Bronze Age kingdoms of Homer’s heroes.", { approx: true });
gr("troy", "Trojan War", -1184, null, 3, [], "The war of Homer’s Iliad.", { approx: true, disputed: "Traditional date from Eratosthenes; its historical basis is debated." });
gr("dark-age", "Greek Dark Age", -1100, -800, 3, [], "Population collapse after the Bronze Age.", { approx: true });
gr("archaic", "Archaic Greece", -800, -480, 2, [], "City-states, colonies, the alphabet, and Homer.", { approx: true });
gr("olympics", "First Olympic Games", -776, null, 2, [], "The traditional start of Greek dating by Olympiads.");
gr("marathon", "Marathon & Salamis", -490, -480, 3, [], "Greeks repel the Persian invasions of Darius and Xerxes.");
gr("classical", "Classical Athens", -480, -338, 1, [], "Pericles, the Parthenon, Socrates, Plato, Aristotle.");
gr("socrates", "Socrates", -470, -399, 3, [], "Athenian philosopher, contemporary of Nehemiah and Malachi.");
gr("alexander", "Alexander the Great", -336, -323, 1, ["Daniel 8:5–8, 21", "Daniel 11:3–4"], "Conquers Persia and Egypt; Daniel’s “notable horn” of the goat.");
gr("seleucids", "Seleucid Empire", -312, -63, 1, ["Daniel 11", "1 Maccabees 1"], "Greek kings of Syria; the “king of the north”, including Antiochus IV Epiphanes.");
gr("septuagint", "Septuagint translated", -250, null, 2, [], "The Hebrew Scriptures translated into Greek at Alexandria; the Bible of the early church.", { approx: true });
gr("antiochus4", "Antiochus IV Epiphanes", -175, -164, 2, ["Daniel 8:9–12", "Daniel 11:21–35"], "Persecutes the Jews and defiles the Temple.");

/* ───────────── Rome ───────────── */
const ro = lane("rome");
ro("rome-founded", "Founding of Rome", -753, null, 2, [], "Traditional date for Romulus’ founding of the city.", { disputed: "Legendary date computed by Varro." });
ro("kings", "Roman kings", -753, -509, 3, [], "Seven legendary kings.", { approx: true });
ro("republic", "Roman Republic", -509, -27, 1, [], "Rule by consuls and senate; Rome conquers Italy, Carthage, Greece, and the East.");
ro("punic", "Punic Wars", -264, -146, 3, [], "Rome against Carthage; Hannibal crosses the Alps.");
ro("pompey", "Pompey takes Jerusalem", -63, null, 1, [], "Roman rule of Judea begins; Pompey enters the Holy of Holies.");
ro("caesar", "Julius Caesar", -49, -44, 2, [], "Dictator; assassinated on the Ides of March.");
ro("empire", "Roman Empire", -27, 476, 1, ["Daniel 2:40", "Luke 2:1"], "The fourth kingdom of Daniel 2 in traditional reading; the world of the New Testament.");
ro("augustus", "Augustus", -27, 14, 1, ["Luke 2:1"], "First emperor; orders the census at Jesus’ birth.");
ro("tiberius", "Tiberius", 14, 37, 2, ["Luke 3:1", "Luke 20:22–25"], "Emperor during Jesus’ ministry; his image on the tribute penny.");
ro("caligula", "Caligula", 37, 41, 3, [], "Orders his statue set up in the Temple but is murdered before it is done.");
ro("claudius", "Claudius", 41, 54, 3, ["Acts 11:28", "Acts 18:2"], "Expels the Jews from Rome.");
ro("nero", "Nero", 54, 68, 2, ["Acts 25:11"], "Paul appeals to him; persecutes Christians after Rome burns in AD 64.");
ro("fire", "Great Fire of Rome", 64, null, 3, [], "Nero blames the Christians; Peter and Paul are martyred in the persecution that follows, by tradition.");
ro("vespasian", "Vespasian & Titus", 69, 81, 2, [], "Flavian emperors who crush the Jewish revolt; the Arch of Titus shows the Temple’s menorah.");
ro("domitian", "Domitian", 81, 96, 3, ["Revelation 1:9"], "Demands worship as “lord and god”.");
ro("trajan", "Trajan", 98, 117, 3, [], "The empire at its largest.");
ro("hadrian", "Hadrian", 117, 138, 3, [], "Rebuilds Jerusalem as Aelia Capitolina.");
ro("constantine", "Constantine", 306, 337, 2, [], "First Christian emperor; founds Constantinople as a new capital.");
ro("sack-410", "Visigoths sack Rome", 410, null, 3, [], "The first fall of Rome to a foreign enemy in 800 years; Augustine writes The City of God in reply.");
ro("fall-west", "Fall of the Western Empire", 476, null, 2, [], "The last western emperor is deposed. The eastern half carries on from Constantinople.");
ro("byzantine", "Eastern Roman (Byzantine) Empire", 395, 750, 1, [], "The Roman Empire continues in the east, Greek-speaking and Christian, ruled from Constantinople.", { disputed: "Historians date its start from 330 (Constantinople founded), 395 (the empire divided), or 476." });
ro("justinian", "Justinian", 527, 565, 3, [], "Reconquers Italy and North Africa, codifies Roman law, and builds Hagia Sophia.");

/* ───────────── Canaan & Israel's neighbors ───────────── */
const nb = lane("neighbors");
nb("canaan", "Canaanite city-states", -3000, -1200, 1, ["Genesis 10:15–19", "Genesis 12:6"], "Walled towns such as Jericho, Megiddo, Hazor, and Shechem, the land the patriarchs wander and Joshua later enters.", { approx: true });
nb("hittites", "Hittite Empire", -1650, -1180, 2, ["Genesis 23", "2 Samuel 11:3"], "Anatolian power; Uriah the Hittite and the sons of Heth.", { approx: true });
nb("bronze-collapse", "Bronze Age collapse", -1177, null, 2, [], "Sea Peoples, including the Philistines, sweep the eastern Mediterranean; empires fall.", { approx: true });
nb("philistines", "Philistines", -1175, -604, 1, ["Judges 13–16", "1 Samuel 17"], "Sea Peoples who settle five cities on the coast of Canaan; Israel’s great enemy under Samson, Saul, and David. Nebuchadnezzar destroys Ashkelon in 604 BC.", { approx: true });
nb("phoenicia", "Phoenician city-states", -1200, -332, 2, ["1 Kings 5", "Ezekiel 27"], "Tyre and Sidon; Hiram helps build the Temple; the alphabet spreads by sea.", { approx: true });
nb("aram", "Aram-Damascus", -1000, -732, 2, ["2 Kings 5", "2 Kings 16:9"], "Aramean kingdom of Ben-Hadad and Naaman, often at war with Israel; its Tel Dan stele mentions the “House of David”. Assyria takes Damascus in 732 BC.", { approx: true });
nb("mesha", "Mesha Stele (Moabite Stone)", -840, null, 3, ["2 Kings 3"], "Mesha king of Moab boasts of throwing off Israel’s rule, naming Omri and the LORD.", { approx: true });
nb("nabataeans", "Nabataean kingdom", -312, 106, 3, ["2 Corinthians 11:32"], "Arab traders who carve Petra; their king Aretas tries to seize Paul in Damascus. Rome annexes them in AD 106.", { approx: true });

/* ───────────── Europe ───────────── */
const eu = lane("europe");
eu("newgrange", "Newgrange tomb, Ireland", -3200, null, 3, [], "A great passage tomb aligned to the midwinter sunrise, older than the pyramids of Giza.", { approx: true });
eu("otzi", "Ötzi the Iceman", -3300, null, 3, [], "A man who died in the Alps, found preserved in ice in 1991 with his copper axe and clothes.", { approx: true });
eu("stonehenge", "Stonehenge raised", -2500, null, 1, [], "Main sarsen stones set up in Britain.", { approx: true });
eu("celts", "Celtic Europe", -800, -50, 2, [], "Iron Age Celtic peoples spread from central Europe to Gaul, Spain, and Britain; Paul writes to their descendants in Galatia.", { approx: true });
eu("etruscans", "Etruscans", -800, -100, 3, [], "City-states of central Italy that shape early Rome, then are absorbed by it.", { approx: true });
eu("roman-britain", "Roman Britain", 43, 410, 3, [], "Rome conquers Britain under Claudius and builds Hadrian’s Wall.");
eu("attila", "Attila the Hun", 434, 453, 3, [], "The Huns raid the Roman Empire from the Danube to Gaul and Italy.");
eu("anglo-saxons", "Anglo-Saxons settle England", 450, null, 3, [], "Germanic peoples settle Britain after the Romans leave.", { approx: true });
eu("clovis", "Clovis and the Franks", 481, 511, 3, [], "The Frankish king unites Gaul and is baptized, founding what becomes France.");
eu("spain-711", "Muslim conquest of Spain", 711, null, 2, [], "Umayyad armies cross from North Africa and take most of the Iberian peninsula.");

/* ───────────── Africa ───────────── */
const af = lane("africa");
af("sahara", "The green Sahara dries", -3500, null, 3, [], "The grasslands of the Sahara turn to desert, pushing people toward the Nile and the south.", { approx: true, disputed: "The drying was gradual, between about 4000 and 2500 BC." });
af("kerma", "Kerma (early Kush)", -2500, -1500, 2, [], "The first great kingdom of Nubia, south of Egypt, rich in gold and cattle.", { approx: true });
af("kush", "Kingdom of Kush", -1070, 350, 1, ["Genesis 10:6", "2 Kings 19:9", "Acts 8:27"], "Nubian kingdom of Napata and Meroë. Its kings rule Egypt as the 25th Dynasty; Tirhakah marches against Sennacherib, and the Ethiopian official of Acts 8 serves its queen, the Candace.", { approx: true });
af("bantu", "Bantu expansion", -1000, 500, 3, [], "Bantu-speaking farmers spread iron and agriculture across central, eastern, and southern Africa.", { approx: true, disputed: "Its start and pace are debated; estimates begin as early as 3000 BC." });
af("nok", "Nok culture", -900, 200, 3, [], "Ironworking farmers of present-day Nigeria known for terracotta sculptures.", { approx: true, disputed: "Dates range from c. 1500 BC to AD 500 depending on the site." });
af("carthage", "Carthage", -814, -146, 2, [], "A Phoenician colony from Tyre becomes a sea power in North Africa, until Rome destroys it.", { approx: true, disputed: "814 BC is the traditional founding date." });
af("aksum", "Kingdom of Aksum", 100, 750, 2, [], "Ethiopian trading power. King Ezana becomes Christian c. 330, and Aksum shelters Muhammad’s early followers in 615.", { approx: true });

/* ───────────── India & South Asia ───────────── */
const sa = lane("southasia");
sa("indus", "Indus Valley civilization", -2600, -1900, 1, [], "Harappa and Mohenjo-daro, planned cities with drains and a still-undeciphered script.", { approx: true });
sa("mauryan", "Mauryan Empire", -322, -185, 2, [], "The first empire to unite most of India, under Chandragupta and Ashoka.");
sa("gupta", "Gupta India", 320, 550, 2, [], "A golden age of Indian science, mathematics, and Hindu art.", { approx: true });
sa("zero", "Brahmagupta’s rules for zero", 628, null, 3, [], "An Indian astronomer writes the first rules for calculating with zero as a number.");

/* ───────────── China & East Asia ───────────── */
const ea = lane("eastasia");
ea("jomon", "Jōmon Japan", -4250, -300, 3, [], "Hunter-gatherers who made some of the world’s oldest pottery; the culture began long before this chart starts.", { approx: true });
ea("longshan", "Longshan culture", -3000, -1900, 3, [], "Neolithic towns along the Yellow River with walls and fine black pottery.", { approx: true });
ea("xia-shang", "Shang dynasty, China", -1600, -1046, 1, [], "Bronze-age China; oracle-bone writing.", { approx: true });
ea("zhou", "Zhou dynasty, China", -1046, -256, 1, [], "Confucius (551–479 BC) and Laozi teach under its later years.", { approx: true });
ea("qin-han", "Qin & Han China", -221, 220, 1, [], "China unified; the Great Wall; Han dynasty trades along the Silk Road.");
ea("yayoi", "Yayoi Japan", -300, 250, 3, [], "Rice farming and metalworking reach Japan from Korea.", { approx: true });
ea("paper", "Paper invented", 105, null, 3, [], "The court official Cai Lun is credited with paper made from bark and rags.");
ea("korea", "Three Kingdoms of Korea", -57, 668, 3, [], "Goguryeo, Baekje, and Silla compete until Silla unites the peninsula.", { approx: true });
ea("tang", "Sui & Tang China", 581, 750, 2, [], "China reunited; the Tang capital Chang’an is the largest city in the world.");

/* ───────────── The Americas ───────────── */
const am = lane("americas");
am("caral", "Caral (Norte Chico), Peru", -3000, -1800, 1, [], "The oldest known cities in the Americas, with pyramids and plazas on Peru’s desert coast.", { approx: true });
am("poverty-point", "Poverty Point, North America", -1700, -1100, 3, [], "Great earthen ridges and mounds built by hunter-gatherers in present-day Louisiana.", { approx: true });
am("olmec", "Olmec civilization", -1200, -400, 2, [], "Mexico’s first civilization, known for colossal stone heads.", { approx: true });
am("maya", "Maya civilization", -1000, 750, 1, [], "Maya cities rise in Mesoamerica and reach their classic height after AD 250, with writing, astronomy, and a calendar.", { approx: true });
am("chavin", "Chavín, Peru", -900, -200, 3, [], "A temple culture whose art spreads across the Andes.", { approx: true });
am("teotihuacan", "Teotihuacan", -100, 550, 2, [], "A planned city near present-day Mexico City, among the largest in the world, with the Pyramid of the Sun.", { approx: true });
am("nazca", "Nazca lines, Peru", -100, 750, 3, [], "Giant animal figures and lines drawn on the desert floor of southern Peru.", { approx: true });
am("hopewell", "Hopewell culture", -100, 500, 3, [], "Mound builders of the Ohio and Mississippi valleys with trade networks across North America.", { approx: true });
am("moche", "Moche, Peru", 100, 750, 3, [], "Irrigation farmers of northern Peru, master potters and goldsmiths.", { approx: true });

/* ───────────── Australia & the Pacific ───────────── */
const oc = lane("oceania");
oc("aboriginal", "Aboriginal Australians", -4250, 750, 1, [], "The world’s oldest continuous cultures, with rock art and songlines spanning tens of thousands of years; the bar starts where this chart does.", { disputed: "People reached Australia at least 50,000 years ago; some evidence suggests 65,000." });
oc("austronesian", "Austronesians sail from Taiwan", -3000, -1500, 3, [], "Seafaring farmers spread through the Philippines and Indonesia.", { approx: true });
oc("dingo", "Dingo reaches Australia", -1500, null, 3, [], "The dingo arrives, probably with seafarers from Southeast Asia.", { approx: true, disputed: "Estimates range from about 3,500 to 8,000 years ago." });
oc("lapita", "Lapita voyagers", -1500, -500, 2, [], "Ocean voyagers settle the western Pacific, reaching Fiji, Tonga, and Samoa, uninhabited until then.", { approx: true });
oc("polynesia", "Polynesian culture forms", -800, 750, 3, [], "In Tonga and Samoa the Lapita settlers become the Polynesians, who later reach Hawaii, Rapa Nui, and New Zealand.", { approx: true });

/* ───────────── World religions ───────────── */
const re = lane("religion");
re("vedic", "Vedic religion (early Hinduism)", -1500, -500, 2, [], "The Rig Veda and the other Vedas, hymns of the Indo-Aryan peoples of north India, root of later Hinduism.",
  { approx: true, disputed: "The Rig Veda is usually dated c. 1500–1200 BC, but it was passed down orally and its dates are estimates." });
re("zoroaster", "Zoroaster (Zarathustra)", -1000, null, 1, ["Matthew 2:1–12"], "Persian prophet of Ahura Mazda. Zoroastrianism becomes the faith of the Persian kings; many identify the Magi who visit the infant Jesus as its priests.",
  { approx: true, disputed: "Estimates for his life range from c. 1500 BC to c. 500 BC." });
re("mahavira", "Mahavira; Jainism", -599, -527, 3, [], "Teacher of non-violence who gives Jainism its classic form in north India.",
  { approx: true, disputed: "Jain tradition gives 599–527 BC; many historians place him 50–100 years later." });
re("buddha", "The Buddha; Buddhism", -563, -483, 1, [], "Siddhartha Gautama, founder of Buddhism in north India, a contemporary of the exile.",
  { approx: true, disputed: "Traditional dates; many scholars now prefer c. 480–400 BC." });
re("confucius", "Confucius", -551, -479, 2, [], "Chinese sage whose teaching on virtue and order becomes Confucianism; a contemporary of Zerubbabel and Esther’s Persia.");
re("laozi", "Laozi; Taoism", -500, null, 3, [], "The sage credited with the Tao Te Ching, the founding text of Taoism.",
  { approx: true, disputed: "Laozi may be legendary; the Tao Te Ching is usually dated to the 4th century BC." });
re("ashoka", "Ashoka spreads Buddhism", -268, -232, 3, [], "The Indian emperor converts and sends Buddhist missionaries across Asia.", { approx: true });
re("mani", "Mani; Manichaeism", 216, 274, 3, [], "Persian prophet whose dualist faith spreads from Rome to China; Augustine follows it before his conversion.");
re("milan", "Christianity legalized", 313, null, 2, [], "Constantine and Licinius grant freedom of worship in the Edict of Milan.");
re("nicaea", "Council of Nicaea", 325, null, 3, [], "The first empire-wide council of bishops writes the Nicene Creed.");
re("state-church", "Christianity becomes Rome’s state religion", 380, null, 3, [], "Emperor Theodosius makes Nicene Christianity the official faith of the empire.");
re("muhammad", "Muhammad; Islam", 570, 632, 1, [], "Born in Mecca; Muslims believe he received the Qur’an from God through the angel Gabriel. By his death most of Arabia has accepted Islam.",
  { approx: true, disputed: "His birth is traditionally placed c. 570; his death in 632 is well established." });
re("quran", "First revelation of the Qur’an", 610, null, 2, [], "In a cave near Mecca, Muhammad receives his first revelation, by Muslim tradition.", { approx: true });
re("hijra", "Hijra to Medina", 622, null, 2, [], "Muhammad and his followers leave Mecca for Medina; year 1 of the Islamic calendar.");
re("rashidun", "Rashidun Caliphate", 632, 661, 2, [], "The first four caliphs; Arab armies take Syria, Jerusalem, Egypt, and Persia.");
re("umayyad", "Umayyad Caliphate", 661, 750, 2, [], "A dynasty ruling from Damascus over an empire stretching from Spain to Central Asia.");
