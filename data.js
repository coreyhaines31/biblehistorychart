/*
 * Timeline data. Years are numbers: negative = BC, positive = AD.
 * Each item: id, lane, title, start, end (omit for a single moment),
 * rank (1 shows at every zoom, 2 at middle zoom, 3 only close up),
 * refs (Scripture references), text, approx (true = "c."), disputed (note),
 * ongoing (true = still continues today).
 */

const NOW = new Date().getFullYear();
const RANGE = { start: -4250, end: NOW + 4 };

const LANES = [
  { id: "events",  name: "Events of the Bible",  color: "#6b2417" },
  { id: "people",  name: "Patriarchs, Prophets, & Apostles", color: "#4a3b28" },
  { id: "books",   name: "When the Books Were Written", color: "#9a7b2f" },
  { id: "israel",  name: "Israel",               color: "#4f7d3f" },
  { id: "judah",   name: "Judah & the Jews",     color: "#7b5e2a" },
  { id: "neighbors", name: "The Holy Land & Its Neighbors", color: "#8a7a4a" },
  { id: "egypt",   name: "Egypt",                color: "#c8962e" },
  { id: "assyria", name: "Assyria",              color: "#a33b2b" },
  { id: "babylon", name: "Babylon & Mesopotamia", color: "#3d5a8c" },
  { id: "persia",  name: "Media & Persia",       color: "#6e4a85" },
  { id: "greece",  name: "Greece",               color: "#2e7f86" },
  { id: "rome",    name: "Rome",                 color: "#8c1d3a" },
  { id: "church",  name: "The Church & the Bible", color: "#3f5f9a" },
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
  { title: "Early Middle Ages",           start: 750,   end: 1054,  color: "#7a6a9a" },
  { title: "Crusades & High Middle Ages", start: 1054,  end: 1453,  color: "#9a5b3a" },
  { title: "Renaissance & Reformation",   start: 1453,  end: 1648,  color: "#3f5f9a" },
  { title: "Enlightenment & Revolutions", start: 1648,  end: 1815,  color: "#5f8a6a" },
  { title: "The Modern World",            start: 1815,  end: 1945,  color: "#6a6a72" },
  { title: "Since 1945",                  start: 1945,  end: NOW,   color: "#2f7f9a" },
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
pe("ishmael", "Ishmael", -2080, -1943, 2, ["Genesis 16", "Genesis 21:8–21", "Genesis 25:9–18"], "Abraham’s firstborn, son of Hagar, Sarah’s Egyptian servant. Sent into the wilderness, he is promised that he will become a great nation; his twelve sons become tribes of the Arabian desert. He and Isaac bury Abraham together; he lives 137 years.", pp);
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
nk("ahaziah-i", "Ahaziah (Israel)", -853, -852, 3, ["1 Kings 22:51–2 Kings 1:18"], "Son of Ahab and Jezebel. After a fall he sends to ask Baal-zebub whether he will recover, and dies as Elijah foretold.");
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
eg("arab-egypt", "Rule of the caliphs", 641, 969, 2, [], "Arab armies take Egypt from the Byzantines; Arabic and Islam gradually spread.");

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
ro("byzantine", "Eastern Roman (Byzantine) Empire", 395, 1453, 1, [], "The Roman Empire continues in the east, Greek-speaking and Christian, ruled from Constantinople.", { disputed: "Historians date its start from 330 (Constantinople founded), 395 (the empire divided), or 476." });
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
af("aksum", "Kingdom of Aksum", 100, 960, 2, [], "Ethiopian trading power. King Ezana becomes Christian c. 330, and Aksum shelters Muhammad’s early followers in 615.", { approx: true });

/* ───────────── India & South Asia ───────────── */
const sa = lane("southasia");
sa("indus", "Indus Valley civilization", -2600, -1900, 1, [], "Harappa and Mohenjo-daro, planned cities with drains and a still-undeciphered script.", { approx: true });
sa("mauryan", "Mauryan Empire", -322, -185, 2, [], "The first empire to unite most of India, under Chandragupta and Ashoka.");
sa("gupta", "Gupta India", 320, 550, 2, [], "A golden age of Indian science, mathematics, and Hindu art.", { approx: true });
sa("zero", "Brahmagupta’s rules for zero", 628, null, 3, [], "An Indian astronomer writes the first rules for calculating with zero as a number.");

/* ───────────── China & East Asia ───────────── */
const ea = lane("eastasia");
ea("jomon", "Jōmon Japan", -2300, -300, 3, [], "Hunter-gatherers who made some of the world’s oldest pottery; the bar begins around the Tower of Babel, when the nations scattered, but archaeologists date the culture thousands of years earlier.", { approx: true });
ea("longshan", "Longshan culture", -3000, -1900, 3, [], "Neolithic towns along the Yellow River with walls and fine black pottery.", { approx: true });
ea("xia-shang", "Shang dynasty, China", -1600, -1046, 1, [], "Bronze-age China; oracle-bone writing.", { approx: true });
ea("zhou", "Zhou dynasty, China", -1046, -256, 1, [], "Confucius (551–479 BC) and Laozi teach under its later years.", { approx: true });
ea("qin-han", "Qin & Han China", -221, 220, 1, [], "China unified; the Great Wall; Han dynasty trades along the Silk Road.");
ea("yayoi", "Yayoi Japan", -300, 250, 3, [], "Rice farming and metalworking reach Japan from Korea.", { approx: true });
ea("paper", "Paper invented", 105, null, 3, [], "The court official Cai Lun is credited with paper made from bark and rags.");
ea("korea", "Three Kingdoms of Korea", -57, 668, 3, [], "Goguryeo, Baekje, and Silla compete until Silla unites the peninsula.", { approx: true });
ea("tang", "Sui & Tang China", 581, 907, 2, [], "China reunited; the Tang capital Chang’an is the largest city in the world.");

/* ───────────── The Americas ───────────── */
const am = lane("americas");
am("caral", "Caral (Norte Chico), Peru", -3000, -1800, 1, [], "The oldest known cities in the Americas, with pyramids and plazas on Peru’s desert coast.", { approx: true });
am("poverty-point", "Poverty Point, North America", -1700, -1100, 3, [], "Great earthen ridges and mounds built by hunter-gatherers in present-day Louisiana.", { approx: true });
am("olmec", "Olmec civilization", -1200, -400, 2, [], "Mexico’s first civilization, known for colossal stone heads.", { approx: true });
am("maya", "Maya civilization", -1000, 1697, 1, [], "Maya cities rise in Mesoamerica and reach their classic height after AD 250, with writing, astronomy, and a calendar. Many southern cities are abandoned around 900; Chichén Itzá and Mayapán carry on in Yucatán, and the last Maya kingdom falls to Spain in 1697. Millions of Maya live in the region today.", { approx: true });
am("chavin", "Chavín, Peru", -900, -200, 3, [], "A temple culture whose art spreads across the Andes.", { approx: true });
am("teotihuacan", "Teotihuacan", -100, 550, 2, [], "A planned city near present-day Mexico City, among the largest in the world, with the Pyramid of the Sun.", { approx: true });
am("nazca", "Nazca lines, Peru", -100, 800, 3, [], "Giant animal figures and lines drawn on the desert floor of southern Peru.", { approx: true });
am("hopewell", "Hopewell culture", -100, 500, 3, [], "Mound builders of the Ohio and Mississippi valleys with trade networks across North America.", { approx: true });
am("moche", "Moche, Peru", 100, 800, 3, [], "Irrigation farmers of northern Peru, master potters and goldsmiths.", { approx: true });

/* ───────────── Australia & the Pacific ───────────── */
const oc = lane("oceania");
oc("aboriginal", "Aboriginal Australians", -2300, NOW, 1, [], "The world’s oldest continuous cultures, with rock art and songlines spanning tens of thousands of years; the bar begins around the Tower of Babel, when the nations scattered, but archaeologists date these cultures much earlier.", { ongoing: true, disputed: "People reached Australia at least 50,000 years ago; some evidence suggests 65,000." });
oc("austronesian", "Austronesians sail from Taiwan", -3000, -1500, 3, [], "Seafaring farmers spread through the Philippines and Indonesia.", { approx: true });
oc("dingo", "Dingo reaches Australia", -1500, null, 3, [], "The dingo arrives, probably with seafarers from Southeast Asia.", { approx: true, disputed: "Estimates range from about 3,500 to 8,000 years ago." });
oc("lapita", "Lapita voyagers", -1500, -500, 2, [], "Ocean voyagers settle the western Pacific, reaching Fiji, Tonga, and Samoa, uninhabited until then.", { approx: true });
oc("polynesia", "Polynesian culture forms", -800, 900, 3, [], "In Tonga and Samoa the Lapita settlers become the Polynesians, who later reach Hawaii, Rapa Nui, and New Zealand.", { approx: true });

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
const ch = lane("church");
ch("milan", "Christianity legalized", 313, null, 2, [], "Constantine and Licinius grant freedom of worship in the Edict of Milan.");
ch("nicaea", "Council of Nicaea", 325, null, 3, [], "The first empire-wide council of bishops writes the Nicene Creed.");
ch("state-church", "Christianity becomes Rome’s state religion", 380, null, 3, [], "Emperor Theodosius makes Nicene Christianity the official faith of the empire.");
re("muhammad", "Muhammad; Islam", 570, 632, 1, [], "Born in Mecca; Muslims believe he received the Qur’an from God through the angel Gabriel. By his death most of Arabia has accepted Islam.",
  { approx: true, disputed: "His birth is traditionally placed c. 570; his death in 632 is well established." });
re("quran", "First revelation of the Qur’an", 610, null, 2, [], "In a cave near Mecca, Muhammad receives his first revelation, by Muslim tradition.", { approx: true });
re("hijra", "Hijra to Medina", 622, null, 2, [], "Muhammad and his followers leave Mecca for Medina; year 1 of the Islamic calendar.");
re("rashidun", "Rashidun Caliphate", 632, 661, 2, [], "The first four caliphs; Arab armies take Syria, Jerusalem, Egypt, and Persia.");
re("umayyad", "Umayyad Caliphate", 661, 750, 2, [], "A dynasty ruling from Damascus over an empire stretching from Spain to Central Asia.");


/* ───────────── After AD 750: the Middle Ages to today ───────────── */
const add = (laneId, ...a) => lane(laneId)(...a);
const now = { ongoing: true };

add("israel", "state-israel", "State of Israel", 1948, NOW, 1, [], "David Ben-Gurion declares the State of Israel on 14 May 1948. War with neighboring Arab states follows, and some 700,000 Palestinian Arabs flee or are expelled. Wars, peace treaties with Egypt (1979) and Jordan (1994), and conflict with the Palestinians shape the decades since.", now);

add("judah", "maimonides", "Maimonides", 1138, 1204, 3, [], "Rabbi, philosopher, and physician in Spain and Egypt; his Mishneh Torah organizes all of Jewish law.");
add("judah", "spain-expulsion", "Jews expelled from Spain", 1492, null, 2, [], "Ferdinand and Isabella order every Jew to convert or leave; the exiles settle across the Ottoman Empire, North Africa, and the Netherlands.");
add("judah", "zionism", "First Zionist Congress", 1897, null, 3, [], "Theodor Herzl gathers Jewish leaders in Basel to seek a Jewish homeland in the Land of Israel.");
add("judah", "holocaust", "The Holocaust", 1941, 1945, 1, [], "Nazi Germany and its collaborators murder about six million Jews, two in every three Jews in Europe.", { disputed: "Persecution began in 1933; the systematic killing is usually dated from the invasion of the Soviet Union in June 1941." });
add("judah", "six-day-war", "Six-Day War", 1967, null, 3, [], "Israel takes the West Bank, Gaza, Sinai, the Golan Heights, and East Jerusalem, including the Temple Mount and Western Wall.");

add("neighbors", "crusader-kingdom", "Crusader Kingdom of Jerusalem", 1099, 1291, 2, [], "The First Crusade takes Jerusalem in 1099 and massacres its Muslim and Jewish inhabitants. Crusader states hold the coast until Acre falls in 1291.");
add("neighbors", "saladin", "Saladin retakes Jerusalem", 1187, null, 3, [], "After victory at Hattin, the sultan Saladin takes Jerusalem and lets most of its Christians ransom themselves.");
add("neighbors", "mamluk", "Mamluk rule", 1260, 1517, 3, [], "Slave-soldier sultans of Egypt stop the Mongols at Ain Jalut and rule the Holy Land and Syria.");
add("neighbors", "ottoman", "Ottoman Empire", 1299, 1922, 1, [], "The Turkish empire takes Constantinople in 1453 and the Holy Land in 1517. Suleiman the Magnificent rebuilds Jerusalem’s walls, which still stand. The empire ends after World War I.");
add("neighbors", "british-mandate", "British Mandate of Palestine", 1920, 1948, 2, [], "Britain rules the land after World War I, having promised in the Balfour Declaration (1917) a national home for the Jewish people.");

add("egypt", "fatimid", "Fatimid Egypt", 969, 1171, 3, [], "A Shia dynasty founds Cairo and the al-Azhar mosque.");
add("egypt", "mamluk-egypt", "Mamluk Egypt", 1250, 1517, 2, [], "Sultans drawn from slave-soldiers rule Egypt and Syria from Cairo.");
add("egypt", "ottoman-egypt", "Ottoman Egypt", 1517, 1882, 3, [], "A province of the Ottoman Empire; from 1805 Muhammad Ali and his heirs rule it almost independently.");
add("egypt", "suez", "Suez Canal opens", 1869, null, 3, [], "The canal joins the Mediterranean to the Red Sea.");
add("egypt", "modern-egypt", "Modern Egypt", 1922, NOW, 2, [], "Independent from Britain in 1922, a republic from 1953.", now);

add("babylon", "baghdad-sacked", "Mongols sack Baghdad", 1258, null, 2, [], "Hulagu’s army destroys the Abbasid capital and its libraries and kills the last caliph.");
add("babylon", "ottoman-iraq", "Ottoman Iraq", 1534, 1918, 3, [], "Baghdad, Mosul, and Basra are provinces of the Ottoman Empire.");
add("babylon", "iraq", "Modern Iraq", 1932, NOW, 2, [], "Independent from 1932; the ruins of Babylon, Nineveh, and Ur lie within its borders.", now);

add("persia", "islamic-persia", "Islamic Persia", 651, 1501, 3, [], "After the Arab conquest, Persia slowly turns Muslim under caliphs, Turkish, and Mongol rulers, while Persian poetry and science flourish.");
add("persia", "safavid", "Safavid Iran", 1501, 1736, 2, [], "The Safavid shahs make Shia Islam the faith of Iran; Isfahan becomes their splendid capital.");
add("persia", "qajar", "Qajar & Pahlavi Iran", 1789, 1979, 3, [], "Shahs rule from Tehran, first the Qajars, then from 1925 the Pahlavis.");
add("persia", "islamic-republic", "Islamic Republic of Iran", 1979, NOW, 2, [], "A revolution ends the monarchy, and Ayatollah Khomeini founds a state ruled by Shia clergy.", now);

add("greece", "ottoman-greece", "Ottoman Greece", 1460, 1821, 3, [], "Greece is ruled from Constantinople by the Ottoman sultans; the Orthodox Church keeps Greek language and faith alive.");
add("greece", "modern-greece", "Modern Greece", 1830, NOW, 2, [], "Greece wins its independence after the war that began in 1821.", now);

add("rome", "holy-roman", "Holy Roman Empire", 800, 1806, 2, [], "The pope crowns Charlemagne emperor on Christmas Day 800; a German-led empire claims Rome’s title until Napoleon ends it.");
add("rome", "constantinople-falls", "Fall of Constantinople", 1453, null, 2, [], "Sultan Mehmed II takes the city; Hagia Sophia becomes a mosque and the last Roman empire ends.");

add("church", "augustine", "Augustine of Hippo", 354, 430, 3, [], "North African bishop whose Confessions and City of God shape Western theology.");
add("church", "vulgate", "Jerome completes the Vulgate", 405, null, 3, [], "Jerome’s Latin translation becomes the Bible of the Western church for a thousand years.", { approx: true });
add("church", "schism", "Great Schism: East and West split", 1054, null, 2, [], "Rome and Constantinople excommunicate each other, dividing Catholic and Orthodox churches.");
add("church", "wycliffe", "Wycliffe Bible", 1382, null, 3, [], "John Wycliffe’s followers produce the first complete Bible in English, copied by hand.", { approx: true });
add("church", "gutenberg", "Gutenberg Bible printed", 1455, null, 2, [], "The first major book printed with movable metal type in Europe; printing soon puts the Bible within reach of ordinary readers.", { approx: true });
add("church", "luther", "Luther’s 95 Theses; the Reformation", 1517, null, 1, ["Romans 1:17"], "Martin Luther challenges the sale of indulgences in Wittenberg, starting the Protestant Reformation. His German Bible (1534) puts Scripture in the language of the people.");
add("church", "tyndale", "William Tyndale", 1494, 1536, 3, [], "Translates the New Testament from Greek into English (1526) and is executed for it.", { approx: true });
add("church", "kjv", "King James Bible", 1611, null, 2, [], "Fifty-four scholars complete the Authorized Version, the English Bible for the next three centuries.");
add("church", "great-awakening", "The Great Awakening", 1730, 1755, 3, [], "Revivals led by Jonathan Edwards, George Whitefield, and John Wesley sweep Britain and its American colonies.", { approx: true });
add("church", "carey", "William Carey sails for India", 1793, null, 3, [], "The start of the modern missionary movement, which carries Christianity to every continent.");
add("church", "pentecostal", "Azusa Street revival", 1906, null, 3, ["Acts 2"], "A Los Angeles revival launches Pentecostalism, today one of the largest Christian movements.");
add("church", "dead-sea-scrolls", "Dead Sea Scrolls found", 1947, null, 2, [], "Bedouin shepherds find ancient scrolls in caves at Qumran; they include parts of every Old Testament book except Esther.");
add("church", "vatican2", "Second Vatican Council", 1962, 1965, 3, [], "The Catholic Church allows Mass in local languages and opens dialogue with other churches and faiths.");

add("religion", "karbala", "Karbala; Sunni and Shia divide", 680, null, 3, [], "Muhammad’s grandson Husayn is killed at Karbala; the split over who should lead Muslims hardens into Sunni and Shia Islam.");
add("religion", "abbasid", "Abbasid Caliphate", 750, 1258, 2, [], "Caliphs ruling from Baghdad preside over an Islamic golden age of science, medicine, and philosophy.");
add("religion", "sikhism", "Guru Nanak; Sikhism", 1469, 1539, 2, [], "In the Punjab, Guru Nanak teaches devotion to one God; his followers become the Sikhs.");
add("religion", "lds", "Latter-day Saints founded", 1830, null, 3, [], "Joseph Smith founds the Church of Jesus Christ of Latter-day Saints in New York.");
add("religion", "bahai", "Bahá’í Faith", 1863, null, 3, [], "In Baghdad, Bahá’u’lláh declares himself a messenger of God, founding the Bahá’í Faith.");

add("europe", "vikings", "Viking Age", 793, 1066, 2, [], "Norse raiders, traders, and settlers range from Ireland to Russia and reach North America.");
add("europe", "norman", "Norman conquest of England", 1066, null, 3, [], "William of Normandy wins at Hastings and takes the English crown.");
add("europe", "black-death", "Black Death", 1347, 1351, 2, [], "Plague kills perhaps a third to a half of Europe’s people.");
add("europe", "renaissance", "Renaissance", 1400, 1600, 2, [], "Italian cities lead a rebirth of art and learning drawn from Greek and Roman sources.", { approx: true });
add("europe", "industrial", "Industrial Revolution", 1760, 1840, 2, [], "Steam power and factories transform Britain, then the world.", { approx: true });
add("europe", "french-rev", "French Revolution", 1789, null, 3, [], "The fall of the Bastille begins the end of France’s monarchy.");
add("europe", "ww1", "World War I", 1914, 1918, 2, [], "About 20 million die; the German, Austrian, Russian, and Ottoman empires collapse.");
add("europe", "ww2", "World War II", 1939, 1945, 1, [], "The deadliest war in history, with 70–85 million dead in Europe, Asia, and Africa.");
add("europe", "berlin-wall", "Berlin Wall falls", 1989, null, 3, [], "The Cold War division of Europe ends.");

add("africa", "ghana-empire", "Ghana Empire", 700, 1240, 3, [], "A West African empire grown rich on the gold trade across the Sahara.", { approx: true });
add("africa", "great-zimbabwe", "Great Zimbabwe", 1100, 1450, 3, [], "A stone-walled city at the center of a southern African trading kingdom.", { approx: true });
add("africa", "mali", "Mali Empire", 1235, 1600, 2, [], "Timbuktu becomes a center of Islamic learning.", { approx: true });
add("africa", "mansa-musa", "Mansa Musa’s pilgrimage", 1324, null, 3, [], "Mali’s king passes through Cairo on the way to Mecca with so much gold that its price falls.");
add("africa", "slave-trade", "Atlantic slave trade", 1500, 1867, 1, [], "About 12.5 million Africans are shipped in chains to the Americas.", { approx: true });
add("africa", "scramble", "Scramble for Africa", 1881, 1914, 3, [], "European powers divide almost all of Africa into colonies.");
add("africa", "independence-africa", "African independence", 1957, 1975, 2, [], "Beginning with Ghana, most African colonies become independent nations.");
add("africa", "apartheid-ends", "Apartheid ends", 1994, null, 3, [], "Nelson Mandela is elected president of South Africa.");

add("southasia", "delhi", "Delhi Sultanate", 1206, 1526, 3, [], "Muslim sultans rule northern India from Delhi.");
add("southasia", "mughal", "Mughal Empire", 1526, 1857, 2, [], "Babur’s heirs rule most of India; Akbar welcomes debate among faiths.");
add("southasia", "taj", "Taj Mahal built", 1632, null, 3, [], "Shah Jahan begins a tomb for his wife Mumtaz Mahal.");
add("southasia", "raj", "British Raj", 1858, 1947, 2, [], "The British Crown rules India directly.");
add("southasia", "india-independence", "India and Pakistan independent", 1947, null, 2, [], "British India is partitioned; millions are uprooted and hundreds of thousands die.");

add("eastasia", "song", "Song China", 960, 1279, 2, [], "Printing, paper money, and the compass flourish.");
add("eastasia", "mongols", "Mongol Empire", 1206, 1368, 1, [], "Genghis Khan and his heirs build the largest land empire in history, from Korea to Hungary.");
add("eastasia", "joseon", "Joseon Korea", 1392, 1897, 3, [], "Korea’s longest dynasty invents the Hangul alphabet.");
add("eastasia", "ming", "Ming China", 1368, 1644, 2, [], "Builds the Forbidden City and most of today’s Great Wall.");
add("eastasia", "qing", "Qing China", 1644, 1912, 2, [], "China’s last imperial dynasty.");
add("eastasia", "meiji", "Meiji Restoration", 1868, null, 3, [], "Japan opens to the West and industrializes rapidly.");
add("eastasia", "prc", "People’s Republic of China", 1949, NOW, 2, [], "Mao Zedong’s Communists win the civil war.", now);

add("americas", "cahokia", "Cahokia", 1050, 1350, 3, [], "The largest city north of Mexico, with earthen mounds by the Mississippi.", { approx: true });
add("americas", "aztec", "Aztec Empire", 1428, 1521, 2, [], "Rules central Mexico from Tenochtitlan until Hernán Cortés conquers it.");
add("americas", "inca", "Inca Empire", 1438, 1533, 2, [], "The largest empire of the Americas, along the Andes, until Pizarro’s conquest.");
add("americas", "columbus", "Columbus reaches the Americas", 1492, null, 1, [], "His voyage begins European conquest and settlement; disease kills most of the native peoples in the following century.");
add("americas", "usa", "United States", 1776, NOW, 2, [], "Thirteen British colonies declare independence.", now);
add("americas", "latin-independence", "Latin American independence", 1810, 1825, 3, [], "Bolívar, San Martín, and others free most of Spanish America.");
add("americas", "civil-war", "American Civil War; slavery ends", 1861, 1865, 3, [], "The Union’s victory ends slavery in the United States.");
add("americas", "moon", "First Moon landing", 1969, null, 3, ["Psalm 8:3–4"], "Apollo 11 lands on the Moon; on the way in 1968, Apollo 8’s crew read Genesis 1 to the world.");

add("oceania", "polynesian-voyages", "Polynesians settle the far Pacific", 900, 1300, 3, [], "Voyaging canoes reach Hawaii, Rapa Nui (Easter Island), and finally New Zealand, where the settlers become the Māori.", { approx: true, disputed: "Radiocarbon dates suggest Hawaii c. 1000 and New Zealand c. 1250–1300; older estimates were centuries earlier." });
add("oceania", "moai", "Moai of Rapa Nui", 1250, 1500, 3, [], "Islanders carve and raise nearly a thousand giant stone statues.", { approx: true });
add("oceania", "cook", "Captain Cook in the Pacific", 1768, 1779, 3, [], "James Cook charts New Zealand and the east coast of Australia.");
add("oceania", "first-fleet", "First Fleet reaches Australia", 1788, null, 2, [], "British convict ships land at Sydney Cove, beginning colonization and devastating Aboriginal peoples.");
add("oceania", "federation", "Australia federates", 1901, null, 3, [], "Six colonies unite as the Commonwealth of Australia.");

/* ───────────── More people and events of the Bible ───────────── */
const xo = { approx: true, disputed: NOTE.exodus };
add("events", "plagues", "The ten plagues", -1447, null, 3, ["Exodus 7–12"], "Water turned to blood, frogs, gnats, flies, the death of livestock, boils, hail, locusts, darkness, and the death of the firstborn.", xo);
add("events", "transfiguration", "The Transfiguration", 29, null, 3, ["Matthew 17:1–8", "Mark 9:2–8", "Luke 9:28–36"], "On a mountain, Jesus is transfigured before Peter, James, and John, and Moses and Elijah appear with him.", { approx: true });
add("events", "lazarus", "Lazarus raised", 29, null, 3, ["John 11"], "Jesus calls his friend Lazarus out of the tomb at Bethany, four days after his death.", { approx: true });
add("events", "last-supper", "The Last Supper", 30, null, 3, ["Matthew 26:17–30", "Luke 22:7–23", "1 Corinthians 11:23–26"], "On the night he is betrayed, Jesus shares the Passover meal with the Twelve and gives them the bread and the cup.", { disputed: "Most scholars date the crucifixion to AD 30 or 33." });
add("events", "ascension", "The Ascension", 30, null, 3, ["Luke 24:50–53", "Acts 1:1–11"], "Forty days after the resurrection, Jesus is taken up into heaven from the Mount of Olives.", { disputed: "Most scholars date the crucifixion to AD 30 or 33." });

add("people", "sarah", "Sarah", -2156, -2029, 3, ["Genesis 17:15–21", "Genesis 21:1–7", "Genesis 23:1–2"], "Abraham’s wife, mother of Isaac at 90; lives 127 years.", pp);
add("people", "rebekah", "Rebekah", -2026, null, 3, ["Genesis 24", "Genesis 25:19–28"], "Marries Isaac at the well in Haran; mother of Esau and Jacob.", pp);
add("people", "rachel-leah", "Rachel & Leah", -1929, null, 3, ["Genesis 29–30", "Genesis 35:16–20"], "Laban’s daughters and Jacob’s wives; with their servants they bear the twelve sons of Israel.", pp);
add("people", "miriam", "Miriam", -1533, -1407, 3, ["Exodus 2:1–10", "Exodus 15:20–21", "Numbers 20:1"], "Sister of Moses and Aaron; leads Israel’s women in song after the Red Sea.", xo);
add("people", "caleb", "Caleb", -1484, -1380, 3, ["Numbers 13–14", "Joshua 14:6–15"], "One of the two faithful spies; at 85 he takes Hebron.", xo);
add("people", "eli", "Eli", -1168, -1070, 3, ["1 Samuel 1–4"], "High priest at Shiloh who raises the boy Samuel; dies at 98 when the Ark is captured.", pj);
add("people", "jephthah", "Jephthah", -1105, -1099, 3, ["Judges 11–12"], "Judge who defeats the Ammonites, bound by a rash vow.", pj);
add("people", "hannah", "Hannah", -1105, null, 3, ["1 Samuel 1–2"], "Prays for a son at Shiloh and gives Samuel to the Lord; her song echoes in Mary’s.", pj);
add("people", "jonathan", "Jonathan", -1070, -1010, 3, ["1 Samuel 18–20", "2 Samuel 1"], "Saul’s son and David’s loyal friend; dies with his father on Mount Gilboa.", { approx: true });
add("people", "bathsheba", "Bathsheba", -995, null, 3, ["2 Samuel 11–12", "1 Kings 1"], "David takes her and arranges her husband’s death; she becomes Solomon’s mother.", { approx: true });
add("people", "jezebel", "Jezebel", -874, -841, 3, ["1 Kings 16:31", "1 Kings 18–21", "2 Kings 9"], "Phoenician queen of Ahab who promotes Baal worship and opposes Elijah.", { approx: true });
add("people", "joel", "Joel", -835, null, 3, ["Joel 2:28–32", "Acts 2:16–21"], "Prophet of the day of the Lord and the Spirit poured out on all people.", { approx: true, disputed: "Joel gives no date. Some place him under the boy-king Joash (c. 835 BC); many scholars date the book after the exile, c. 400 BC." });
add("people", "zephaniah", "Zephaniah", -630, null, 3, ["Zephaniah 1:1"], "Prophet in the days of Josiah, a descendant of King Hezekiah.", { approx: true });
add("people", "nahum", "Nahum", -650, null, 3, ["Nahum 1:1", "Nahum 3"], "Foretells the fall of Nineveh.", { approx: true, disputed: "Written after Thebes fell in 663 BC and before Nineveh fell in 612 BC." });
add("people", "habakkuk", "Habakkuk", -607, null, 3, ["Habakkuk 1–3", "Habakkuk 2:4"], "Asks why God allows evil, and hears that “the righteous shall live by his faith”.", { approx: true });
add("people", "obadiah", "Obadiah", -586, null, 3, ["Obadiah 1"], "The shortest book of the Old Testament, a judgment on Edom for joining in Jerusalem’s fall.", { approx: true, disputed: "Usually placed just after 586 BC; some date it earlier, c. 845 BC." });
add("people", "ezra", "Ezra", -458, -430, 3, ["Ezra 7–10", "Nehemiah 8"], "Priest and scribe who brings the Law back to Jerusalem and reads it to the people.", { approx: true });
add("people", "mordecai", "Mordecai", -474, null, 3, ["Esther 2–10"], "Esther’s cousin, who uncovers Haman’s plot against the Jews.", { approx: true });
add("people", "mary-magdalene", "Mary Magdalene", 30, null, 3, ["Luke 8:1–3", "John 20:1–18"], "Follower of Jesus and the first to see him risen.", { approx: true });
add("people", "barnabas", "Barnabas", 35, 61, 3, ["Acts 4:36–37", "Acts 13–15"], "The “son of encouragement” who vouches for Paul and travels with him.", { approx: true });
add("people", "priscilla-aquila", "Priscilla & Aquila", 50, null, 3, ["Acts 18", "Romans 16:3–5"], "Tentmakers and church leaders who work alongside Paul in Corinth and Ephesus.", { approx: true });
add("people", "timothy", "Timothy", 50, 97, 3, ["Acts 16:1–3", "1 Timothy 1:2", "2 Timothy 1:5"], "Paul’s young co-worker and pastor at Ephesus; by tradition martyred there.", { approx: true });
add("judah", "caiaphas", "Caiaphas, high priest", 18, 36, 3, ["Matthew 26:57–68", "John 11:49–53"], "High priest who presides at the trial of Jesus. His family ossuary was found in Jerusalem in 1990.");
add("judah", "agrippa2", "Herod Agrippa II", 48, 93, 3, ["Acts 25:13–26:32"], "The last Herodian king, before whom Paul makes his defense.", { approx: true });

/* ───────────── When the books were written ─────────────
 * Bars show the traditional dating; the disputed notes give the main scholarly view. */
const bk = (id, title, s, e, rank, refs, text, note) => add("books", id, title, s, e, rank, refs, text, { approx: true, disputed: note });
bk("bk-torah", "Torah (Genesis–Deuteronomy)", -1446, -1406, 2, ["Deuteronomy 31:9–24", "Luke 24:44"], "The five books of Moses: creation, the patriarchs, the Exodus, and the Law.", "Jewish and Christian tradition credits Moses, writing in the wilderness. Most scholars see the Torah woven from older sources and completed in the Persian period, c. 500–400 BC.");
bk("bk-history", "Joshua to Kings", -1380, -560, 3, ["2 Kings 25:27–30"], "Israel’s history from the conquest to the exile; Kings ends with Jehoiachin released in Babylon in 561 BC.", "Tradition names Joshua, Samuel, and Jeremiah as writers. Many scholars see one ‘Deuteronomistic History’ edited under Josiah and finished in the exile.");
bk("bk-psalms", "Book of Psalms", -1010, -450, 3, ["Psalm 90", "Psalm 137"], "Israel’s hymnbook: 73 psalms bear David’s name, one Moses’, and some come from the exile.", "Individual psalms span about a thousand years; the book reached its final form after the exile.");
bk("bk-wisdom", "Proverbs, Ecclesiastes, & Song of Songs", -970, -931, 3, ["1 Kings 4:29–34", "Proverbs 25:1"], "Wisdom linked with Solomon; Hezekiah’s scribes add more proverbs about 700 BC.", "Many scholars date Ecclesiastes to the 3rd century BC and see Proverbs as collected over centuries.");
bk("bk-prophets", "Writing prophets", -790, -430, 3, ["Amos 1:1", "Malachi 1:1"], "From Amos and Hosea in the 8th century BC to Malachi; their words are written down by them or their disciples.", "Scholars often see later additions within the books, most famously in Isaiah.");
bk("bk-isaiah", "Book of Isaiah", -740, -681, 2, ["Isaiah 1:1", "Isaiah 40:1", "Isaiah 44:28"], "The prophet’s visions from Uzziah to Hezekiah, including the Servant songs.", "Most scholars hold that chapters 40–55, which name Cyrus, were written by a prophet of the exile c. 540 BC, and 56–66 after the return.");
bk("bk-daniel", "Book of Daniel", -536, null, 2, ["Daniel 1:21", "Daniel 11"], "Stories of Daniel at the courts of Babylon and Persia, and visions of kingdoms to come.", "Traditionally written by Daniel c. 536 BC. Most critical scholars date its final form to c. 165 BC, because chapter 11 describes Antiochus IV in close detail.");
bk("bk-chronicles", "Chronicles, Ezra, & Nehemiah", -450, -400, 3, ["2 Chronicles 36:22–23", "Ezra 1:1–3"], "Israel’s story retold for the returned exiles.", "Usually dated 450–350 BC; Jewish tradition credits Ezra.");
bk("bk-james", "Letter of James", 48, null, 3, ["James 1:1"], "Often thought the earliest New Testament book, from Jesus’ brother in Jerusalem.", "Dated c. 45–62 if by James; some scholars place it late in the 1st century.");
bk("bk-paul", "Paul’s letters", 49, 67, 2, ["Galatians 1:1", "2 Peter 3:15–16"], "Thirteen letters to churches and co-workers, the earliest writings of the New Testament.", "Seven letters are accepted by nearly all scholars as Paul’s; many doubt he wrote Ephesians, Colossians, 2 Thessalonians, and the letters to Timothy and Titus.");
bk("bk-mark", "Gospel of Mark", 60, null, 2, ["Mark 1:1"], "By tradition Peter’s memories, written down by Mark in Rome.", "Tradition gives the 50s or 60s; most scholars date it c. 66–70, around the fall of the Temple.");
bk("bk-matthew-luke", "Matthew, Luke, & Acts", 62, 85, 3, ["Luke 1:1–4", "Acts 1:1"], "Two Gospels using Mark, and Luke’s sequel on the early church.", "Acts ends with Paul still in prison c. 62, which some take as its date; most scholars date Matthew and Luke–Acts c. 80–90.");
bk("bk-john", "Gospel of John", 90, null, 2, ["John 20:30–31", "John 21:24"], "The fourth Gospel, by tradition written at Ephesus by the beloved disciple.", "Most scholars date it c. 90–100.");
bk("bk-masoretes", "Masoretic Text", 600, 1000, 3, [], "Jewish scribes in Tiberias add vowels and notes to the Hebrew Bible; the Aleppo Codex (c. 930) is the oldest complete copy.", "Dates of the Masoretes’ work are approximate.");

/* ───────────── The church from the apostles to the Middle Ages ───────────── */
add("church", "ignatius", "Ignatius of Antioch", 35, 108, 3, [], "Bishop of Antioch who writes seven letters on his way to martyrdom in Rome.", { approx: true });
add("church", "polycarp", "Polycarp", 69, 155, 3, [], "Bishop of Smyrna, a disciple of John; burned at 86 saying, “How can I blaspheme my King who saved me?”", { approx: true });
add("church", "justin", "Justin Martyr", 100, 165, 3, [], "Philosopher who defends the faith to the emperors; gives the earliest description of Sunday worship.", { approx: true });
add("church", "irenaeus", "Irenaeus", 130, 202, 3, [], "Bishop of Lyon who answers the Gnostics and names the four Gospels.", { approx: true });
add("church", "tertullian", "Tertullian", 155, 220, 3, [], "North African writer who first uses the word “Trinity” in Latin.", { approx: true });
add("church", "origen", "Origen", 185, 253, 3, [], "Scholar of Alexandria who compiles the Hexapla, six versions of the Old Testament side by side.", { approx: true });
add("church", "antony", "Antony and the desert monks", 270, 356, 3, [], "Christians withdraw to the Egyptian desert; monasticism begins.", { approx: true });
add("church", "athanasius", "Athanasius; the New Testament canon", 367, null, 2, [], "Athanasius of Alexandria’s Easter letter is the first to list exactly the 27 books of today’s New Testament.");
add("church", "chrysostom", "John Chrysostom", 347, 407, 3, [], "“Golden-mouthed” preacher and archbishop of Constantinople.", { approx: true });
add("church", "jerome", "Jerome", 347, 420, 3, [], "Scholar who translates the Bible into Latin in Bethlehem.", { approx: true });
add("church", "patrick", "Patrick in Ireland", 432, null, 3, [], "A former slave returns to Ireland as a missionary bishop.", { approx: true });
add("church", "chalcedon", "Council of Chalcedon", 451, null, 3, [], "Defines Christ as one person in two natures; the churches of Egypt and Syria reject it and divide.");
add("church", "benedict", "Benedict’s Rule", 529, null, 3, [], "Benedict founds Monte Cassino; his Rule shapes Western monasteries for centuries.", { approx: true });
add("church", "gregory", "Gregory the Great", 590, 604, 3, [], "Pope who sends Augustine of Canterbury to convert the English.");
add("church", "nestorian-china", "Christianity reaches China", 635, null, 3, [], "The monk Alopen arrives at the Tang court in Chang’an, as recorded on the Xi’an Stele.");
add("church", "bede", "Bede", 673, 735, 3, [], "English monk and historian who popularizes dating years “AD”.");
add("church", "cyril-methodius", "Cyril and Methodius", 863, null, 3, [], "Brothers who bring the gospel to the Slavs and create an alphabet to write their Bible.");
add("church", "francis", "Francis of Assisi", 1181, 1226, 3, ["Matthew 10:7–10"], "Gives up his wealth and founds the Franciscan friars.");
add("church", "aquinas", "Thomas Aquinas", 1225, 1274, 3, [], "Theologian whose Summa Theologiae joins faith and Aristotle’s philosophy.");
add("church", "hus", "Jan Hus burned", 1415, null, 3, [], "The Czech reformer, inspired by Wycliffe, is burned at the Council of Constance.");

/* Ties across time: links between items centuries apart. Each shows on both items. */
const TIES = [
  { a: "ishmael", b: "muhammad", note: "Genesis says Ishmael’s twelve sons became tribes living from Havilah to Shur, in the Arabian desert (Genesis 25:12–18), and in the 1st century Josephus already counted the Arabs as his descendants. Muslim tradition traces Muhammad’s descent from Ishmael through the Quraysh tribe of Mecca, and the Qur’an says Abraham and Ishmael raised the foundations of the Kaaba (Qur’an 2:127). The genealogy was written down many centuries later and cannot be checked by historians." },
  { a: "isaac-offered", b: "dome", note: "The Dome of the Rock stands on the Temple Mount, which Jewish tradition identifies with Mount Moriah, where Abraham bound Isaac (Genesis 22:2; 2 Chronicles 3:1). Muslims honor the rock as the place from which Muhammad ascended to heaven." },
  { a: "isaiah", b: "dead-sea-scrolls", note: "The Great Isaiah Scroll from Qumran, copied about 125 BC, is roughly a thousand years older than the earliest Hebrew Isaiah known before 1947, and its text closely matches." },
  { a: "hasmonean", b: "state-israel", note: "Israel in 1948 is the first lasting independent Jewish state since the Hasmonean kingdom fell under Roman control in 63 BC." },
  { a: "tyndale", b: "kjv", note: "The King James translators kept much of Tyndale’s wording; by common estimates about four-fifths of its New Testament is his." },
  { a: "isaiah", b: "crucifixion", note: "Isaiah 53 describes a servant “pierced for our transgressions” who bears the sins of many; the New Testament applies it to Jesus’ death (Acts 8:32–35; 1 Peter 2:22–25)." },
  { a: "micah", b: "nativity", note: "Micah foretold a ruler of Israel from Bethlehem (Micah 5:2); Matthew quotes it to explain where Jesus was born (Matthew 2:5–6)." },
  { a: "jeremiah", b: "cyrus-decree", note: "Jeremiah said the exile would last seventy years (Jeremiah 29:10); Ezra opens with Cyrus’s decree “to fulfill the word of the Lord by the mouth of Jeremiah” (Ezra 1:1)." },
  { a: "babel", b: "pentecost", note: "At Babel God confused human languages and scattered the nations (Genesis 11); at Pentecost people from every nation heard the apostles in their own languages (Acts 2:5–11). Christian readers have long seen one as the reversal of the other." },
  { a: "exodus", b: "crucifixion", note: "Jesus died at Passover, the feast remembering the Exodus. Paul calls him “our Passover lamb” (1 Corinthians 5:7), and John notes that none of his bones were broken, as with the Passover lamb (John 19:36; Exodus 12:46)." },
  { a: "davidic-covenant", b: "jesus", note: "God promised David a son whose throne would last forever (2 Samuel 7:12–16). The Gospels call Jesus the Son of David, and the angel tells Mary he will receive “the throne of his father David” (Luke 1:32)." },
  { a: "covenant", b: "pentecost", note: "God promised Abraham that all the families of the earth would be blessed through him (Genesis 12:3). Peter quotes it in Jerusalem just after Pentecost (Acts 3:25), and Paul calls it the gospel preached in advance (Galatians 3:8)." },
  { a: "jerusalem-falls", b: "temple-destroyed", note: "Jewish tradition holds that both Temples were destroyed on the same day of the calendar, the 9th of Av, still kept as a fast called Tisha B’Av." },
  { a: "isaac-offered", b: "first-temple", note: "Solomon built the Temple “on Mount Moriah” (2 Chronicles 3:1), the name of the place where Abraham was told to offer Isaac (Genesis 22:2)." },
  { a: "wycliffe", b: "hus", note: "Hus read Wycliffe’s writings, carried from England to Prague, and the Council of Constance condemned both men; Luther later said, “We are all Hussites.”" },
  { a: "paul", b: "luther", note: "Luther said his breakthrough came while studying Paul’s letter to the Romans: “the righteous shall live by faith” (Romans 1:17)." },
];

/* Guided tours: each stop is an item id and a one-line caption. */
const TOURS = [
  { id: "abraham-exile", title: "Abraham to the Exile", blurb: "From God’s call to Abraham to the fall of Jerusalem, in 12 stops.", stops: [
    ["call-abram", "God calls Abram to leave Ur for a land he will be shown, and promises to bless all nations through him."],
    ["isaac-offered", "Abraham’s faith is tested on Mount Moriah, where the Temple will one day stand."],
    ["to-egypt", "Famine drives Jacob’s family to Egypt, where Joseph rules under Pharaoh."],
    ["exodus", "After 430 years, Moses leads Israel out of slavery through the sea."],
    ["sinai", "At Mount Sinai God gives the Law and makes Israel his covenant people."],
    ["jericho", "Under Joshua, Israel crosses the Jordan into Canaan."],
    ["judges", "Centuries of judges: a cycle of falling away, oppression, and rescue."],
    ["david", "David unites the tribes and makes Jerusalem his capital; God promises him an everlasting throne."],
    ["first-temple", "Solomon builds the Temple in Jerusalem."],
    ["division", "After Solomon, the kingdom splits into Israel in the north and Judah in the south."],
    ["samaria-falls", "Assyria destroys the northern kingdom and scatters its people."],
    ["jerusalem-falls", "Babylon burns Jerusalem and the Temple, and Judah goes into exile."],
  ]},
  { id: "life-of-jesus", title: "The life of Jesus", blurb: "From Bethlehem to Pentecost, in 9 stops.", stops: [
    ["nativity", "Jesus is born in Bethlehem in the last years of Herod the Great."],
    ["baptism", "John baptizes Jesus in the Jordan, and his public ministry begins."],
    ["transfiguration", "On the mountain, Moses and Elijah appear with Jesus in glory."],
    ["lazarus", "At Bethany, Jesus raises his friend Lazarus from the dead."],
    ["last-supper", "At Passover, Jesus shares bread and wine with his disciples."],
    ["crucifixion", "Jesus is crucified under Pontius Pilate and rises on the third day."],
    ["ascension", "Forty days later he is taken up into heaven."],
    ["pentecost", "The Spirit comes at Pentecost, and the church is born in Jerusalem."],
    ["paul-rome", "Within a generation the message reaches Rome itself."],
  ]},
  { id: "how-we-got-the-bible", title: "How we got the Bible", blurb: "From Moses to the Dead Sea Scrolls, in 12 stops.", stops: [
    ["bk-torah", "The five books of Moses, the foundation of the Hebrew Bible."],
    ["bk-isaiah", "The prophets’ words are written down and treasured."],
    ["septuagint", "In Alexandria, the Hebrew Scriptures are translated into Greek."],
    ["bk-paul", "Paul’s letters to the churches are the earliest New Testament writings."],
    ["bk-mark", "The Gospels put the life of Jesus in writing."],
    ["athanasius", "Athanasius lists the 27 books of the New Testament we have today."],
    ["vulgate", "Jerome translates the Bible into Latin, the Bible of the West for a thousand years."],
    ["bk-masoretes", "Jewish scribes carefully preserve the Hebrew text."],
    ["wycliffe", "The first complete English Bible, copied by hand."],
    ["gutenberg", "Printing puts the Bible within reach of ordinary readers."],
    ["kjv", "The King James Bible, the English Bible for three centuries."],
    ["dead-sea-scrolls", "Scrolls a thousand years older than any known copy are found at Qumran."],
  ]},
  { id: "empires", title: "The empires around Israel", blurb: "Egypt to Rome: the powers that shaped the Bible’s story, in 10 stops.", stops: [
    ["new-kingdom", "Egypt at its height, the land of the Exodus."],
    ["neo-assyria", "Assyria rises as the first great world empire."],
    ["sennacherib", "Sennacherib besieges Jerusalem in Hezekiah’s day."],
    ["nebuchadnezzar", "Babylon’s Nebuchadnezzar takes Jerusalem and carries Judah into exile."],
    ["cyrus", "Persia’s Cyrus conquers Babylon and lets the exiles go home."],
    ["alexander", "Alexander’s conquests spread Greek language across the East."],
    ["antiochus4", "Antiochus IV desecrates the Temple, sparking the Maccabean revolt."],
    ["pompey", "Rome’s Pompey takes Jerusalem in 63 BC."],
    ["augustus", "Augustus orders the census that brings Joseph and Mary to Bethlehem."],
    ["temple-destroyed", "Rome destroys the Second Temple in AD 70."],
  ]},
  { id: "abrahams-family", title: "Abraham’s family: three faiths", blurb: "How Judaism, Christianity, and Islam all look back to Abraham, in 9 stops.", stops: [
    ["abraham", "Abraham, father of many nations, honored by Jews, Christians, and Muslims."],
    ["ishmael", "Ishmael, his firstborn, is promised that he too will become a great nation."],
    ["isaac", "Isaac, the son of promise, through whom the covenant passes."],
    ["jacob", "Jacob, renamed Israel, father of the twelve tribes."],
    ["sinai", "At Sinai, Israel receives the Law, the heart of Judaism."],
    ["jesus", "Jesus, a Jew of Nazareth, whom Christians confess as Messiah."],
    ["pentecost", "The church spreads the faith of Abraham to every nation."],
    ["muhammad", "Muhammad, who Muslims believe descends from Ishmael, preaches Islam in Arabia."],
    ["dome", "On Mount Moriah, the Dome of the Rock rises where the Temple once stood."],
  ]},
];

/* Family lines: child → [[parent id, note on skipped generations]]. The first parent is the line of descent. */
const FAMILY = {
  seth: [["adam"]], enosh: [["seth"]], kenan: [["enosh"]], mahalalel: [["kenan"]], jared: [["mahalalel"]],
  enoch: [["jared"]], methuselah: [["enoch"]], lamech: [["methuselah"]], noah: [["lamech"]], shem: [["noah"]],
  peleg: [["shem", "through Arphaxad, Shelah, and Eber"]], terah: [["peleg", "through Reu, Serug, and Nahor"]],
  abraham: [["terah"]], isaac: [["abraham"], ["sarah"]], ishmael: [["abraham"]], jacob: [["isaac"], ["rebekah"]],
  joseph: [["jacob"], ["rachel-leah"]],
  david: [["jacob", "through Judah, Perez, … Boaz, Obed, and Jesse (Ruth 4:18–22)"], ["ruth", "great-grandmother, through Obed and Jesse"]],
  solomon: [["david"], ["bathsheba"]], rehoboam: [["solomon"]], abijah: [["rehoboam"]], asa: [["abijah"]],
  jehoshaphat: [["asa"]], "jehoram-j": [["jehoshaphat"]], "ahaziah-j": [["jehoram-j"], ["athaliah"]], "joash-j": [["ahaziah-j"]],
  amaziah: [["joash-j"]], uzziah: [["amaziah"]], jotham: [["uzziah"]], ahaz: [["jotham"]], hezekiah: [["ahaz"]],
  manasseh: [["hezekiah"]], amon: [["manasseh"]], josiah: [["amon"]], "jehoahaz-j": [["josiah"]], jehoiakim: [["josiah"]],
  zedekiah: [["josiah"]], jehoiachin: [["jehoiakim"]],
  zerubbabel: [["jehoiachin", "grandson, through Shealtiel (Matthew 1:12)"]],
  jesus: [["zerubbabel", "through nine generations to Joseph in Matthew 1:13–16; Luke 3 gives a different line"], ["mary"]],
  nadab: [["jeroboam1"]], elah: [["baasha"]], ahab: [["omri"]], "ahaziah-i": [["ahab"], ["jezebel"]], "joram-i": [["ahab"], ["jezebel"]],
  athaliah: [["ahab", "daughter of Ahab, probably by Jezebel"]], "jehoahaz-i": [["jehu"]], "jehoash-i": [["jehoahaz-i"]],
  jeroboam2: [["jehoash-i"]], "zechariah-k": [["jeroboam2"]],
  archelaus: [["herod"]], antipas: [["herod"]], agrippa1: [["herod", "grandson, through Aristobulus"]], agrippa2: [["agrippa1"]],
};

/* Where things happened, for the locator map: [longitude, latitude, name]. */
const PLACES = {
  jerusalem: [35.23, 31.78, "Jerusalem"], bethlehem: [35.2, 31.7, "Bethlehem"], nazareth: [35.3, 32.7, "Nazareth"],
  galilee: [35.55, 32.83, "Galilee"], jordan: [35.55, 31.84, "The Jordan River"], ur: [46.1, 30.96, "Ur"], haran: [39.03, 36.86, "Haran"],
  hebron: [35.1, 31.53, "Hebron"], beersheba: [34.79, 31.25, "Beersheba"], sodom: [35.4, 31.05, "South of the Dead Sea"],
  goshen: [31.8, 30.6, "Goshen, Nile Delta"], redsea: [32.6, 29.9, "The Red Sea"], sinai: [33.97, 28.54, "Mount Sinai (traditional site)"],
  wilderness: [34.5, 30.0, "Sinai wilderness"], jericho: [35.44, 31.87, "Jericho"], shiloh: [35.29, 32.06, "Shiloh"],
  aphek: [34.93, 32.1, "Aphek"], gibeah: [35.23, 31.82, "Gibeah"], ramah: [35.2, 31.85, "Ramah"], elah: [34.96, 31.69, "Valley of Elah"],
  carmel: [35.05, 32.67, "Mount Carmel"], samaria: [35.19, 32.28, "Samaria"], shechem: [35.28, 32.21, "Shechem"],
  tirzah: [35.33, 32.27, "Tirzah"], tekoa: [35.22, 31.64, "Tekoa"], anathoth: [35.26, 31.81, "Anathoth"],
  moresheth: [34.9, 31.6, "Moresheth"], gathhepher: [35.32, 32.74, "Gath-hepher"], uz: [36.5, 31.0, "Land of Uz (Edom?)"],
  moab: [35.75, 31.3, "Moab"], dibon: [35.78, 31.5, "Dibon, Moab"], dan: [35.65, 33.25, "Tel Dan"], lachish: [34.85, 31.56, "Lachish"],
  nineveh: [43.15, 36.36, "Nineveh"], nimrud: [43.33, 36.1, "Nimrud"], assur: [43.26, 35.46, "Assur"], babylon: [44.42, 32.54, "Babylon"],
  uruk: [45.64, 31.32, "Uruk"], akkad: [44.1, 33.1, "Akkad (site unknown)"], susa: [48.25, 32.19, "Susa"], persepolis: [52.89, 29.93, "Persepolis"],
  ecbatana: [48.52, 34.8, "Ecbatana"], ctesiphon: [44.58, 33.09, "Ctesiphon"], behistun: [47.44, 34.39, "Behistun"],
  ararat: [44.3, 39.7, "Mountains of Ararat"], damascus: [36.29, 33.51, "Damascus"], antioch: [36.16, 36.2, "Antioch"],
  ephesus: [27.34, 37.94, "Ephesus"], smyrna: [27.14, 38.42, "Smyrna"], corinth: [22.88, 37.91, "Corinth"], patmos: [26.55, 37.31, "Patmos"],
  rome: [12.5, 41.9, "Rome"], athens: [23.73, 37.98, "Athens"], alexandria: [29.92, 31.2, "Alexandria"], memphis: [31.25, 29.85, "Memphis"],
  giza: [31.13, 29.98, "Giza"], thebes: [32.64, 25.7, "Thebes"], amarna: [30.9, 27.65, "Amarna"], abusimbel: [31.63, 22.34, "Abu Simbel"],
  cairo: [31.24, 30.04, "Cairo"], suez: [32.55, 30.6, "Suez Canal"], constantinople: [28.98, 41.01, "Constantinople (Istanbul)"],
  mecca: [39.83, 21.42, "Mecca"], medina: [39.61, 24.47, "Medina"], karbala: [44.03, 32.62, "Karbala"], baghdad: [44.36, 33.31, "Baghdad"],
  qumran: [35.46, 31.74, "Qumran"], masada: [35.35, 31.32, "Masada"], caesarea: [34.89, 32.5, "Caesarea"], tyre: [35.2, 33.27, "Tyre"],
  nicaea: [29.72, 40.43, "Nicaea"], chalcedon: [29.03, 40.98, "Chalcedon"], milan: [9.19, 45.46, "Milan"], hippo: [7.77, 36.88, "Hippo"],
  carchemish: [38.01, 36.83, "Carchemish"], qarqar: [36.3, 35.8, "Qarqar"], petra: [35.44, 30.33, "Petra"], hattusa: [34.62, 40.02, "Hattusa"],
  knossos: [25.16, 35.3, "Knossos, Crete"], mycenae: [22.76, 37.73, "Mycenae"], troy: [26.24, 39.96, "Troy"], olympia: [21.63, 37.64, "Olympia"],
  marathon: [23.97, 38.15, "Marathon"], carthage: [10.32, 36.85, "Carthage"], aksum: [38.72, 14.13, "Aksum"], meroe: [33.75, 16.94, "Meroë, Kush"],
  kerma: [30.4, 19.6, "Kerma"], tiberias: [35.53, 32.79, "Tiberias"], gaza: [34.45, 31.5, "Gaza"], acre: [35.07, 32.92, "Acre"],
  hattin: [35.45, 32.8, "Hattin"], philistia: [34.6, 31.65, "Philistine coast"], phoenicia: [35.5, 33.9, "Phoenician coast"],
  canaan: [35.2, 32.0, "Canaan"], basel: [7.59, 47.56, "Basel"], spain: [-4.0, 40.0, "Spain"], tarsus: [34.9, 36.92, "Tarsus"],
  bethany: [35.26, 31.77, "Bethany"], tabor: [35.39, 32.69, "Mount Tabor (by tradition)"], olives: [35.24, 31.78, "Mount of Olives"],
  stonehenge: [-1.83, 51.18, "Stonehenge"], newgrange: [-6.48, 53.69, "Newgrange, Ireland"], otzi: [10.84, 46.78, "Ötztal Alps"],
  mainz: [8.27, 50.0, "Mainz"], london: [-0.13, 51.51, "London"], oxford: [-1.26, 51.75, "Oxford"], prague: [14.42, 50.09, "Prague"],
  constance: [9.17, 47.66, "Constance"], wittenberg: [12.64, 51.87, "Wittenberg"], assisi: [12.61, 43.07, "Assisi"],
  cassino: [13.81, 41.49, "Monte Cassino"], ireland: [-7.6, 53.4, "Ireland"], jarrow: [-1.48, 54.98, "Jarrow, England"],
  naples: [14.25, 40.85, "Naples"], lyon: [4.83, 45.76, "Lyon"], moravia: [17.1, 49.2, "Moravia"], aachen: [6.08, 50.78, "Aachen"],
  hastings: [0.59, 50.91, "Hastings"], paris: [2.35, 48.86, "Paris"], berlin: [13.4, 52.52, "Berlin"], vatican: [12.45, 41.9, "Vatican City"],
  scandinavia: [10.0, 59.0, "Scandinavia"], florence: [11.26, 43.77, "Florence"], manchester: [-2.24, 53.48, "Manchester"],
  xian: [108.94, 34.34, "Xi’an (Chang’an)"], luoyang: [112.45, 34.62, "Luoyang"], qufu: [116.99, 35.6, "Qufu"], beijing: [116.4, 39.9, "Beijing"],
  karakorum: [102.83, 47.2, "Karakorum"], gyeongju: [129.22, 35.84, "Korea"], japan: [138.5, 36.5, "Japan"], tokyo: [139.69, 35.69, "Tokyo"],
  anyang: [114.35, 36.1, "Anyang"], mohenjodaro: [68.14, 27.33, "Mohenjo-daro"], bodhgaya: [84.99, 24.7, "Bodh Gaya"],
  pataliputra: [85.14, 25.6, "Pataliputra"], sarnath: [83.02, 25.38, "Sarnath"], vaishali: [85.13, 25.99, "Vaishali"],
  punjab: [74.0, 31.0, "Punjab"], balkh: [66.9, 36.76, "Bactria (disputed)"], delhi: [77.21, 28.61, "Delhi"], agra: [78.04, 27.17, "Agra"],
  ujjain: [75.78, 23.18, "Ujjain"], serampore: [88.34, 22.75, "Serampore, India"],
  teotihuacan: [-98.84, 19.69, "Teotihuacan"], tikal: [-89.62, 17.22, "Tikal"], nazca: [-75.13, -14.74, "Nazca"], caral: [-77.52, -10.89, "Caral"],
  povertypoint: [-91.41, 32.64, "Poverty Point"], sanlorenzo: [-94.75, 17.75, "San Lorenzo"], chavin: [-77.18, -9.59, "Chavín de Huántar"],
  ohio: [-83.0, 39.3, "Ohio valley"], moche: [-79.0, -8.1, "Northern Peru"], cahokia: [-90.06, 38.66, "Cahokia"],
  tenochtitlan: [-99.13, 19.43, "Tenochtitlan (Mexico City)"], cusco: [-71.97, -13.53, "Cusco"], bahamas: [-74.5, 24.1, "The Bahamas"],
  philadelphia: [-75.16, 39.95, "Philadelphia"], bogota: [-74.07, 4.71, "South America"], gettysburg: [-77.23, 39.83, "United States"],
  palmyra: [-77.23, 43.06, "Palmyra, New York"], losangeles: [-118.24, 34.05, "Los Angeles"], capecanaveral: [-80.6, 28.57, "Cape Canaveral"],
  rapanui: [-109.35, -27.12, "Rapa Nui"], kakadu: [132.9, -12.4, "Arnhem Land, Australia"], sydney: [151.21, -33.86, "Sydney"],
  australia: [134.0, -25.0, "Australia"], taiwan: [121.0, 23.7, "Taiwan"], bismarck: [150.0, -4.0, "Bismarck Islands"],
  tonga: [-175.2, -21.2, "Tonga & Samoa"], hawaii: [-155.5, 19.6, "Hawaii"], newzealand: [174.0, -41.0, "Pacific Ocean"],
  zimbabwe: [30.93, -20.27, "Great Zimbabwe"], timbuktu: [-3.0, 16.77, "Timbuktu"], koumbi: [-7.97, 15.77, "Koumbi Saleh"],
  nok: [8.0, 9.5, "Nok, Nigeria"], sahara: [10.0, 23.0, "The Sahara"], westafrica: [0.0, 6.0, "West Africa"], ghana: [-1.0, 7.9, "Ghana"],
  southafrica: [28.0, -26.0, "South Africa"], congo: [20.0, -2.0, "Central Africa"], amritsar: [73.98, 31.47, "Talwandi, Punjab"],
  tehran: [51.39, 35.69, "Tehran"], isfahan: [51.67, 32.65, "Isfahan"], aleppo: [37.16, 36.2, "Aleppo"],
};
const WHERE = {
  creation: null, flood: "ararat", babel: "babylon", "call-abram": "haran", covenant: "hebron", sodom: "sodom", "isaac-offered": "jerusalem",
  "to-egypt": "goshen", exodus: "redsea", sinai: "sinai", jericho: "jericho", "ark-taken": "aphek", "saul-anointed": "ramah",
  "david-goliath": "elah", "jerusalem-taken": "jerusalem", "davidic-covenant": "jerusalem", "first-temple": "jerusalem", division: "shechem",
  carmel: "carmel", "samaria-falls": "samaria", "hezekiah-siege": "jerusalem", "josiah-reform": "jerusalem", "deport-605": "babylon",
  "deport-597": "babylon", "jerusalem-falls": "jerusalem", "cyrus-decree": "babylon", "second-temple": "jerusalem", purim: "susa",
  "ezra-return": "jerusalem", walls: "jerusalem", "ot-closes": "jerusalem", desecration: "jerusalem", hanukkah: "jerusalem",
  "herod-temple": "jerusalem", nativity: "bethlehem", baptism: "jordan", crucifixion: "jerusalem", pentecost: "jerusalem", stephen: "jerusalem",
  conversion: "damascus", "journey-1": "antioch", council: "jerusalem", "journey-2": "corinth", "journey-3": "ephesus", "paul-rome": "rome",
  "temple-destroyed": "jerusalem", revelation: "patmos", plagues: "goshen", transfiguration: "tabor", lazarus: "bethany",
  "last-supper": "jerusalem", ascension: "olives",
  noah: "ararat", terah: "ur", abraham: "hebron", sarah: "hebron", isaac: "beersheba", rebekah: "haran", ishmael: "beersheba", jacob: "haran",
  "rachel-leah": "haran", job: "uz", joseph: "memphis", moses: "sinai", aaron: "sinai", miriam: "wilderness", joshua: "jericho", caleb: "hebron",
  deborah: "ramah", gideon: "shechem", jephthah: [35.9, 32.3, "Gilead"], ruth: "bethlehem", samson: "philistia", eli: "shiloh", hannah: "shiloh",
  samuel: "ramah", jonathan: "gibeah", bathsheba: "jerusalem", nathan: "jerusalem", elijah: "carmel", jezebel: "samaria", elisha: "samaria",
  joel: "jerusalem", jonah: "nineveh", amos: "tekoa", hosea: "samaria", isaiah: "jerusalem", micah: "moresheth", nahum: "nineveh",
  zephaniah: "jerusalem", habakkuk: "jerusalem", jeremiah: "jerusalem", obadiah: "jerusalem", ezekiel: "babylon", daniel: "babylon",
  zerubbabel: "jerusalem", haggai: "jerusalem", esther: "susa", mordecai: "susa", ezra: "jerusalem", nehemiah: "jerusalem",
  "john-baptist": "jordan", jesus: "nazareth", mary: "nazareth", "mary-magdalene": "galilee", peter: "rome", james: "jerusalem",
  paul: "tarsus", barnabas: "antioch", "priscilla-aquila": "corinth", timothy: "ephesus", "john-apostle": "ephesus",
  sojourn: "goshen", wilderness: "wilderness", conquest: "jericho", judges: "shiloh", united: "jerusalem", saul: "gibeah", david: "jerusalem",
  solomon: "jerusalem", jeroboam1: "shechem", nadab: "tirzah", baasha: "tirzah", elah: "tirzah", zimri: "tirzah", "state-israel": "jerusalem",
  "samaria-resettled": "samaria",
  exile: "babylon", maimonides: "cairo", "spain-expulsion": "spain", zionism: "basel", holocaust: "berlin", masada: "masada",
  mishnah: "galilee", talmud: "babylon", caiaphas: "jerusalem", pilate: "caesarea", agrippa2: "caesarea",
  canaan: "canaan", hittites: "hattusa", "bronze-collapse": "canaan", philistines: "philistia", phoenicia: "tyre", aram: "damascus",
  mesha: "dibon", nabataeans: "petra", "crusader-kingdom": "jerusalem", saladin: "hattin", mamluk: "jerusalem", ottoman: "constantinople",
  "british-mandate": "jerusalem",
  predynastic: "thebes", giza: "giza", "middle-kingdom": "thebes", hyksos: "goshen", "new-kingdom": "thebes", thutmose3: "thebes",
  akhenaten: "amarna", ramesses2: "abusimbel", merneptah: "thebes", shishak: "jerusalem", ptolemies: "alexandria", "roman-egypt": "alexandria",
  "arab-egypt": "cairo", fatimid: "cairo", "mamluk-egypt": "cairo", "ottoman-egypt": "cairo", suez: "suez", "modern-egypt": "cairo",
  "old-assyria": "assur", "middle-assyria": "assur", "neo-assyria": "nimrud", qarqar: "qarqar", "nineveh-falls": "nineveh",
  uruk: "uruk", sumer: "ur", akkad: "akkad", ur3: "ur", hammurabi: "babylon", carchemish: "carchemish", "baghdad-sacked": "baghdad",
  "ottoman-iraq": "baghdad", iraq: "baghdad",
  media: "ecbatana", achaemenid: "persepolis", cyrus: "persepolis", darius1: "behistun", xerxes: "persepolis", artaxerxes1: "susa",
  darius3: "persepolis", parthia: "ctesiphon", sasanian: "ctesiphon", "islamic-persia": "isfahan", safavid: "isfahan", qajar: "tehran",
  "islamic-republic": "tehran",
  minoan: "knossos", mycenae: "mycenae", troy: "troy", olympics: "olympia", marathon: "marathon", alexander: "alexandria",
  seleucids: "antioch", septuagint: "alexandria", antiochus4: "antioch",
  pompey: "jerusalem", fire: "rome", "sack-410": "rome", byzantine: "constantinople", constantine: "constantinople",
  justinian: "constantinople", "holy-roman": "aachen", "constantinople-falls": "constantinople",
  milan: "milan", nicaea: "nicaea", "state-church": "constantinople", augustine: "hippo", vulgate: "bethlehem", jerome: "bethlehem",
  schism: "constantinople", wycliffe: "oxford", gutenberg: "mainz", luther: "wittenberg", tyndale: "london", kjv: "london",
  "great-awakening": "philadelphia", carey: "serampore", pentecostal: "losangeles", "dead-sea-scrolls": "qumran", vatican2: "vatican",
  ignatius: "antioch", polycarp: "smyrna", justin: "rome", irenaeus: "lyon", tertullian: "carthage", origen: "alexandria",
  antony: [32.0, 28.9, "Egyptian desert"], athanasius: "alexandria", chrysostom: "constantinople", patrick: "ireland", chalcedon: "chalcedon",
  benedict: "cassino", gregory: "rome", "nestorian-china": "xian", bede: "jarrow", "cyril-methodius": "moravia", francis: "assisi",
  aquinas: "naples", hus: "constance",
  vedic: "punjab", zoroaster: "balkh", mahavira: "vaishali", buddha: "bodhgaya", confucius: "qufu", laozi: "luoyang", ashoka: "pataliputra",
  mani: "ctesiphon", muhammad: "mecca", quran: "mecca", hijra: "medina", rashidun: "medina", umayyad: "damascus", karbala: "karbala",
  abbasid: "baghdad", sikhism: "amritsar", lds: "palmyra", bahai: "baghdad", dome: "jerusalem", "jerusalem-637": "jerusalem",
  newgrange: "newgrange", otzi: "otzi", stonehenge: "stonehenge", etruscans: "florence", "roman-britain": "london", "anglo-saxons": "london",
  "spain-711": "spain", vikings: "scandinavia", norman: "hastings", "black-death": "florence", renaissance: "florence",
  industrial: "manchester", "french-rev": "paris", "berlin-wall": "berlin", clovis: "paris",
  sahara: "sahara", kerma: "kerma", kush: "meroe", nok: "nok", carthage: "carthage", aksum: "aksum", bantu: "congo",
  "ghana-empire": "koumbi", "great-zimbabwe": "zimbabwe", mali: "timbuktu", "mansa-musa": "timbuktu", "slave-trade": "westafrica",
  "independence-africa": "ghana", "apartheid-ends": "southafrica",
  indus: "mohenjodaro", mauryan: "pataliputra", gupta: "pataliputra", zero: "ujjain", delhi: "delhi", mughal: "agra", taj: "agra",
  raj: "delhi", "india-independence": "delhi",
  jomon: "japan", "xia-shang": "anyang", zhou: "luoyang", "qin-han": "xian", yayoi: "japan", paper: "luoyang", korea: "gyeongju",
  tang: "xian", song: "luoyang", mongols: "karakorum", joseon: "gyeongju", ming: "beijing", qing: "beijing", meiji: "tokyo", prc: "beijing",
  caral: "caral", "poverty-point": "povertypoint", olmec: "sanlorenzo", maya: "tikal", chavin: "chavin", teotihuacan: "teotihuacan",
  nazca: "nazca", hopewell: "ohio", moche: "moche", cahokia: "cahokia", aztec: "tenochtitlan", inca: "cusco", columbus: "bahamas",
  usa: "philadelphia", "latin-independence": "bogota", "civil-war": "gettysburg", moon: "capecanaveral",
  aboriginal: "kakadu", austronesian: "taiwan", dingo: "australia", lapita: "bismarck", polynesia: "tonga",
  "polynesian-voyages": "newzealand", moai: "rapanui", cook: "newzealand", "first-fleet": "sydney", federation: "sydney",
};
/* Rows whose items mostly happened in one place, for items not listed above. */
const LANE_WHERE = { israel: "samaria", judah: "jerusalem", egypt: "memphis", assyria: "nineveh", babylon: "babylon", persia: "susa", greece: "athens", rome: "rome" };

/* Journeys, for the route maps: each path is a list of stops, a PLACES key or [longitude, latitude, name].
 * Many routes are uncertain; the note says how sure the line is. */
const ROUTES = {
  "call-abram": { title: "Abram’s journey to Canaan", note: "Genesis 11:31–12:9. The route along the Fertile Crescent is the natural one; Scripture names only the stops.",
    paths: [["ur", "haran", "shechem", [35.22, 31.93, "Bethel"], "hebron"]] },
  "to-egypt": { title: "Jacob’s family goes down to Egypt", note: "Genesis 46.", paths: [["hebron", "beersheba", "goshen"]] },
  exodus: { title: "The Exodus from Egypt to Sinai", note: "The traditional southern route (Exodus 12–19). The crossing point and the location of Mount Sinai are both debated; other proposals put Sinai in northern Sinai or Arabia.",
    paths: [[[31.82, 30.8, "Rameses"], [32.0, 30.55, "Succoth"], "redsea", [32.9, 29.6, "Marah"], [33.15, 29.1, "Elim"], "sinai"]] },
  wilderness: { title: "Forty years in the wilderness", note: "Numbers 10–36 and 33. Many campsites cannot be located; this traces the main known points.",
    paths: [["sinai", [34.97, 29.55, "Ezion-geber"], [34.42, 30.69, "Kadesh-barnea"], [35.4, 30.3, "Around Edom"], [35.73, 31.77, "Mount Nebo"]]] },
  conquest: { title: "The conquest of Canaan", note: "Joshua 3–11: the crossing, the central campaign, then the southern and northern campaigns.",
    paths: [[[35.73, 31.77, "Plains of Moab"], "jericho", [35.26, 31.92, "Ai"], [35.18, 31.85, "Gibeon"], "lachish", "hebron"], [[35.18, 31.85, "Gibeon"], "shechem", [35.57, 33.02, "Hazor"]]] },
  jericho: { title: "Crossing the Jordan to Jericho", note: "Joshua 3–6.", paths: [[[35.73, 31.77, "Plains of Moab"], [35.55, 31.84, "The Jordan"], "jericho"]] },
  babel: { title: "The nations spread out from Babel", note: "Genesis 10–11, as the Table of Nations is traditionally mapped. The arrows show directions, not routes, and many identifications are uncertain.", rays: true,
    paths: [["babylon", [28.0, 39.0, "Japheth: Asia Minor"]], ["babylon", [23.5, 38.0, "Javan: Greece"]], ["babylon", [44.5, 40.5, "Gomer & Magog: the north"]],
      ["babylon", [48.3, 32.2, "Elam"]], ["babylon", [43.2, 36.4, "Asshur"]], ["babylon", [45.0, 24.0, "Joktan: Arabia"]],
      ["babylon", "canaan"], ["babylon", [31.2, 30.0, "Mizraim: Egypt"]], ["babylon", [33.0, 17.0, "Cush"]]] },
  "samaria-falls": { title: "Israel taken to Assyria", note: "2 Kings 17:6 names Halah, the Habor river of Gozan, and the cities of the Medes.",
    paths: [["samaria", "damascus", [38.01, 36.83, "Carchemish"], [40.0, 36.85, "Gozan, on the Habor"], "nineveh", "ecbatana"]] },
  "deport-605": { title: "Daniel taken to Babylon", note: "Armies and captives followed the Euphrates rather than crossing the desert.",
    paths: [["jerusalem", "damascus", [36.55, 34.52, "Riblah"], [40.89, 34.55, "Mari"], "babylon"]] },
  "deport-597": { title: "Jehoiachin and Ezekiel exiled", note: "2 Kings 24:10–16. The route followed the Euphrates.",
    paths: [["jerusalem", "damascus", [36.55, 34.52, "Riblah"], [40.89, 34.55, "Mari"], "babylon"]] },
  "jerusalem-falls": { title: "Judah taken to Babylon", note: "2 Kings 25. Zedekiah was brought to Nebuchadnezzar at Riblah.",
    paths: [["jerusalem", "damascus", [36.55, 34.52, "Riblah"], [40.89, 34.55, "Mari"], "babylon"]] },
  exile: { title: "Into exile in Babylon", note: "The deportations of 605, 597, and 586 BC followed the Euphrates.",
    paths: [["jerusalem", "damascus", [36.55, 34.52, "Riblah"], [40.89, 34.55, "Mari"], "babylon"]] },
  "cyrus-decree": { title: "The return from Babylon", note: "Ezra 1–2. Ezra 7:9 says the later journey took four months.",
    paths: [["babylon", [40.89, 34.55, "Mari"], [36.55, 34.52, "Riblah"], "damascus", "jerusalem"]] },
  "ezra-return": { title: "Ezra’s return to Jerusalem", note: "Ezra 7–8: from the Ahava canal near Babylon, about four months.",
    paths: [["babylon", [40.89, 34.55, "Mari"], [36.55, 34.52, "Riblah"], "damascus", "jerusalem"]] },
  nativity: { title: "From Nazareth to Bethlehem", note: "Luke 2:1–7, and the flight to Egypt in Matthew 2:13–15.",
    paths: [["nazareth", "bethlehem"], ["bethlehem", [31.5, 30.4, "Egypt"]]] },
  conversion: { title: "Saul on the road to Damascus", note: "Acts 9.", paths: [["jerusalem", "damascus"]] },
  "journey-1": { title: "Paul’s first missionary journey", note: "Acts 13–14.",
    paths: [["antioch", [35.93, 36.12, "Seleucia"], [33.9, 35.18, "Salamis"], [32.4, 34.76, "Paphos"], [30.85, 36.96, "Perga"], [31.19, 38.31, "Pisidian Antioch"],
      [32.49, 37.87, "Iconium"], [32.38, 37.58, "Lystra"], [33.36, 37.35, "Derbe"], [32.38, 37.58, "Lystra"], [31.19, 38.31, "Pisidian Antioch"], [30.7, 36.88, "Attalia"], "antioch"]] },
  "journey-2": { title: "Paul’s second missionary journey", note: "Acts 15:36–18:22.",
    paths: [["antioch", "tarsus", [33.36, 37.35, "Derbe"], [32.38, 37.58, "Lystra"], [26.16, 39.75, "Troas"], [24.29, 41.01, "Philippi"], [22.94, 40.64, "Thessalonica"],
      [22.2, 40.52, "Berea"], "athens", "corinth", "ephesus", "caesarea", "jerusalem", "antioch"]] },
  "journey-3": { title: "Paul’s third missionary journey", note: "Acts 18:23–21:17.",
    paths: [["antioch", [33.36, 37.35, "Galatia"], "ephesus", [26.16, 39.75, "Troas"], [24.29, 41.01, "Philippi"], "corinth", [24.29, 41.01, "Philippi"],
      [26.16, 39.75, "Troas"], [27.28, 37.53, "Miletus"], "tyre", "caesarea", "jerusalem"]] },
  "paul-rome": { title: "Paul’s voyage to Rome", note: "Acts 27–28, including the shipwreck on Malta.",
    paths: [["caesarea", [35.37, 33.56, "Sidon"], [29.98, 36.26, "Myra"], [24.8, 34.93, "Fair Havens, Crete"], [14.4, 35.9, "Malta"],
      [15.29, 37.08, "Syracuse"], [15.65, 38.11, "Rhegium"], [14.12, 40.82, "Puteoli"], "rome"]] },
  hijra: { title: "The Hijra from Mecca to Medina", note: "Muhammad’s migration in 622, the start of the Islamic calendar.", paths: [["mecca", "medina"]] },
};
