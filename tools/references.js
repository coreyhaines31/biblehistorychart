// Rows: name | reading note | passage(s), with optional internal links on generated rows.
module.exports = ({ add, ITEMS, BY, esc, href, fmtRange, refLink, BOOKS }) => {
  function list(slug, title, lede, anchor, note, entries) {
    const rows = typeof entries === "string" ? entries.trim().split("\n").map(line => line.split("|")) : entries;
    const search = rows.length >= 12;
    const body = `<aside class="note"><b>How to read this list</b>${esc(note)}</aside>
      ${search ? `<div class="reference-filter" hidden><label for="reference-query">Find in this list</label><input id="reference-query" type="search" placeholder="Name, topic, or passage"><output for="reference-query" aria-live="polite"></output></div>` : ""}
      <ol class="reference-list">${rows.map(([name, detail, passages, url], i) => `
        <li value="${i + 1}"><strong>${url ? `<a href="${esc(url)}">${esc(name)}</a>` : esc(name)}</strong>
          <div>${esc(detail)}</div><div class="refs">${passages.split(";").map(refLink).join(" ")}</div></li>`).join("")}
      </ol>
      <p class="cta"><a href="/#${anchor}">See ${esc(BY[anchor].title)} on the timeline →</a></p>`;
    add("lists", slug, title, lede, body, { ids: [anchor], css: "references.css", js: search ? ["references.js"] : [] });
  }

  const chronological = BOOKS.slice().sort((a, b) => a.written[0] - b.written[0]);
  function bookRow(b) {
    const [start, end] = b.written;
    const date = fmtRange({ start, end: start === end ? null : end, approx: b.approx });
    return [b.name, `${date} · ${b.author}`, b.name === "Psalms" ? "Psalm 1" : `${b.name} 1`, `/books/${b.slug}/`];
  }
  list("books-of-the-bible-in-chronological-order", "Books of the Bible in Chronological Order",
    "When were the 66 books of the Protestant Bible written? Compare their proposed dates and authors, and open each book to see the evidence for its date.", "moses",
    "This is composition order, not story order. The chart uses mostly traditional dates, sorting by the start of each range and keeping Bible order for ties. Collections like Psalms grew over centuries. Scholars often date the final forms of books much later.", chronological.map(bookRow));

  list("pauls-letters", "Paul’s Letters in Chronological Order",
    "From Galatians to 2 Timothy, these 13 New Testament letters bear Paul’s name. Compare the proposed dates with the journeys and imprisonments in Acts.", "paul",
    "This reconstruction puts Galatians before the Jerusalem council (Acts 15), places the prison letters in Rome, and assumes Paul traveled again after Acts 28. All three points are debated. Ties follow Bible order. Authorship is especially disputed for the letters to Timothy and Titus. Hebrews is anonymous.",
    chronological.filter(b => b.group === "bk-paul").map(bookRow));

  // The events lane includes later additions, not always in narrative order within a year.
  const sequence = ["plagues", "exodus", "sinai", "last-supper", "crucifixion", "ascension", "pentecost"];
  list("bible-events-in-order", "Major Bible Events in Chronological Order",
    "Follow the chart’s event markers from creation to John’s vision on Patmos, with passages for each turning point and historical setting.", "creation",
    "These are selected milestones, including historical context between the Testaments. Early Genesis dates are calculations from the Hebrew genealogies, not established historical dates. The chart uses the early Exodus date and AD 30 for the crucifixion. Events within a year can overlap.",
    ITEMS.filter(o => o.lane === "events").sort((a, b) => a.start - b.start || sequence.indexOf(a.id) - sequence.indexOf(b.id))
      .map(o => [o.title, `${fmtRange(o)} · ${o.text}`, o.refs.join(";"), href(o.id)]));

  list("days-of-creation", "The Seven Days of Creation in Order", "Genesis opens with six days of creation and a seventh day set apart for rest. Compare what takes shape in days one to three with what fills it in days four to six.", "creation",
    "The numbering follows Genesis 1:1–2:3. It describes the passage’s structure without deciding how long each day represents.", `
Light|Light and darkness are distinguished as day and night.|Genesis 1:1–5
Sky|The expanse separates waters above from waters below.|Genesis 1:6–8
Land and plants|Seas gather, dry ground appears, and plants yield seed and fruit.|Genesis 1:9–13
Lights in the sky|The greater and lesser lights mark times and seasons; stars also appear.|Genesis 1:14–19
Sea creatures and birds|God blesses creatures of water and sky to multiply.|Genesis 1:20–23
Land animals and humanity|God makes humans in his image and gives them responsibility for living things.|Genesis 1:24–31
Rest|God ceases from his work and makes the seventh day holy.|Genesis 2:1–3`);

  list("oldest-people-in-the-bible", "The Ten Oldest People in the Bible", "Methuselah lived 969 years in the Hebrew text of Genesis. How do the other nine longest recorded lifespans compare?", "methuselah",
    "Ranked by total years explicitly reported in the Masoretic text or summed from its figures. Greek and Samaritan manuscripts differ. Enoch’s 365 years end with God taking him, not a death notice (Genesis 5:23–24).", `
Methuselah|969 years · Father of Lamech.|Genesis 5:25–27
Jared|962 years · Father of Enoch.|Genesis 5:18–20
Noah|950 years · Includes 350 years after the flood.|Genesis 9:28–29
Adam|930 years · The first lifespan recorded.|Genesis 5:3–5
Seth|912 years · Father of Enosh.|Genesis 5:6–8
Kenan|910 years · Also spelled Cainan.|Genesis 5:12–14
Enosh|905 years · Son of Seth.|Genesis 5:9–11
Mahalalel|895 years · Father of Jared.|Genesis 5:15–17
Lamech|777 years · Noah’s father, not Cain’s descendant in Genesis 4.|Genesis 5:28–31
Shem|600 years · 100 at Arpachshad’s birth plus another 500.|Genesis 11:10–11`);

  list("ages-of-the-patriarchs", "Ages of the Patriarchs at Key Events", "How old were Abraham, Isaac, Jacob, and Joseph when they married, had children, moved, or died? Genesis gives ages for particular moments in their lives.", "abraham",
    "Grouped by person in generation order. Only explicit ages are used. For example, Genesis 22 calls Isaac a boy or young man but gives no age at the binding.", `
Abraham · 75|Abram leaves Haran for Canaan.|Genesis 12:4
Abraham · 86|Hagar bears Ishmael.|Genesis 16:16
Abraham · 99|He receives the sign of circumcision.|Genesis 17:24
Abraham · 100|Sarah bears Isaac.|Genesis 21:5
Abraham · 175|Isaac and Ishmael bury him.|Genesis 25:7–9
Isaac · 40|He marries Rebekah.|Genesis 25:20
Isaac · 60|Esau and Jacob are born.|Genesis 25:26
Isaac · 180|His sons bury him.|Genesis 35:28–29
Jacob · 130|He gives his age to Pharaoh.|Genesis 47:9
Jacob · 147|His last 17 years are spent in Egypt.|Genesis 47:28
Joseph · 17|He tends flocks with his brothers.|Genesis 37:2
Joseph · 30|He enters Pharaoh’s service as ruler over Egypt.|Genesis 41:46
Joseph · 110|He dies in Egypt, asking that his bones be taken home.|Genesis 50:24–26`);

  list("twelve-tribes-of-israel", "The Twelve Tribes of Israel in Birth Order", "Meet Jacob’s twelve sons and their mothers, from Leah’s firstborn Reuben to Rachel’s younger son Benjamin.", "jacob",
    "Genesis 29–30 and 35 give this family sequence. Land lists often count Joseph through Ephraim and Manasseh and omit Levi, whose descendants received towns instead of a tribal territory (Joshua 14:3–4).", `
Reuben|Leah’s first son and Jacob’s firstborn.|Genesis 29:32
Simeon|Leah says the Lord has heard her.|Genesis 29:33
Levi|Leah hopes for a closer bond with Jacob.|Genesis 29:34
Judah|Leah names him in praise of the Lord.|Genesis 29:35
Dan|Bilhah bears him; Rachel speaks of justice.|Genesis 30:4–6
Naphtali|Bilhah’s second son; Rachel recalls her struggle.|Genesis 30:7–8
Gad|Zilpah bears him; Leah names him.|Genesis 30:9–11
Asher|Zilpah’s second son brings Leah happiness.|Genesis 30:12–13
Issachar|Leah calls him her reward.|Genesis 30:17–18
Zebulun|Leah’s sixth son, born before Dinah.|Genesis 30:19–21
Joseph|Rachel’s first son; she asks for another.|Genesis 30:22–24
Benjamin|Rachel calls him Ben-oni as she dies; Jacob renames him.|Genesis 35:16–18`);

  list("ten-plagues-of-egypt", "The Ten Plagues of Egypt in Order", "Trace the confrontations between Moses and Pharaoh from the Nile turning to blood to the death of the firstborn.", "plagues",
    "Exodus supplies the sequence. Psalms 78 and 105 retell selected plagues in different arrangements. The Hebrew terms for the third and fourth plagues leave the species uncertain.", `
Blood|The Nile becomes undrinkable and fish die.|Exodus 7:14–25
Frogs|Frogs enter homes, beds, and ovens.|Exodus 8:1–15
Gnats or lice|Dust becomes insects; the magicians cannot repeat the sign.|Exodus 8:16–19
Swarms of flies|Goshen is singled out for protection.|Exodus 8:20–32
Livestock disease|The blow falls on Egyptian animals in the field.|Exodus 9:1–7
Boils|Soot scattered into the air brings sores.|Exodus 9:8–12
Hail|Some of Pharaoh’s servants heed the warning and shelter workers and animals.|Exodus 9:13–35
Locusts|The insects consume what survived the hail.|Exodus 10:1–20
Darkness|Three days of darkness contrast with light in Israelite homes.|Exodus 10:21–29
Death of the firstborn|After the Passover instructions, Pharaoh orders Israel to leave.|Exodus 12:21–33`);

  list("ten-commandments", "The Ten Commandments in Order", "Read the ten commands at Sinai alongside Moses’ retelling in Deuteronomy, from worship of God to desires for a neighbor’s possessions.", "sinai",
    "These summaries follow common Reformed numbering. Jewish tradition counts the opening declaration as the first word. Catholics and Lutherans group the first prohibitions and distinguish two kinds of coveting.", `
Have no other gods|The commands begin with rescue from slavery.|Exodus 20:2–3;Deuteronomy 5:6–7
Do not worship images|Israel must not bow down to created likenesses.|Exodus 20:4–6;Deuteronomy 5:8–10
Do not misuse God’s name|The command warns against taking the name in vain.|Exodus 20:7;Deuteronomy 5:11
Keep the Sabbath holy|Exodus recalls creation; Deuteronomy recalls freedom from slavery.|Exodus 20:8–11;Deuteronomy 5:12–15
Honor father and mother|The command carries a promise of long life in the land.|Exodus 20:12;Deuteronomy 5:16
Do not murder|Often translated “Thou shalt not kill.”|Exodus 20:13;Deuteronomy 5:17
Do not commit adultery|This protects the marriage bond.|Exodus 20:14;Deuteronomy 5:18
Do not steal|Taking what belongs to another is forbidden.|Exodus 20:15;Deuteronomy 5:19
Do not bear false witness|The wording singles out testimony against a neighbor.|Exodus 20:16;Deuteronomy 5:20
Do not covet|The two accounts name a neighbor’s house and wife in different orders.|Exodus 20:17;Deuteronomy 5:21`);

  list("covenants-in-the-bible", "Major Covenants in the Bible", "Compare the promises, signs, and obligations that connect Noah, Abraham, Israel, the priesthood, David, and the new covenant.", "covenant",
    "These are divine covenants explicitly called covenants in the biblical narrative or later Scripture, in story order. Agreements between people and theological categories such as a covenant of works are outside this list.", `
Noah|The rainbow marks a promise to all living creatures after the flood.|Genesis 9:8–17
Abraham|God promises descendants and land; circumcision becomes the sign.|Genesis 15:18–21;Genesis 17:7–14
Israel at Sinai|The people accept the words Moses reads from the covenant book.|Exodus 24:3–8
Phinehas|Aaron’s grandson receives a promise of peace and continuing priesthood.|Numbers 25:10–13
David|God promises a lasting royal house. A psalm calls this a covenant.|2 Samuel 7:12–16;Psalm 89:3–4
New covenant|Jeremiah speaks of forgiveness and law written on hearts. Jesus connects the cup to this promise.|Jeremiah 31:31–34;Luke 22:20`);

  list("feasts-of-israel", "Seven Feasts of Israel in Order", "Follow the annual calendar in Leviticus 23 from Passover in the first month to the shelters of the seventh month.", "sinai",
    "This common count separates Passover and Unleavened Bread and leaves out the weekly Sabbath. Appointed times include a fast day. Biblical months do not line up exactly with modern calendar months.", `
Passover|Month 1, day 14 at twilight.|Leviticus 23:5
Unleavened Bread|Month 1, days 15–21, with assemblies on the first and last days.|Leviticus 23:6–8
Firstfruits|A sheaf of the new harvest is presented the day after the Sabbath. Traditions differ on which Sabbath.|Leviticus 23:9–14
Weeks (Pentecost)|Count fifty days from the sheaf offering to the new grain offering.|Leviticus 23:15–22
Trumpets|Month 7, day 1, a rest day marked by blasts.|Leviticus 23:23–25
Day of Atonement|Month 7, day 10, a solemn day of self-denial.|Leviticus 23:26–32
Booths (Tabernacles)|Month 7, days 15–21, followed by an eighth-day gathering.|Leviticus 23:33–43`);

  list("offerings-in-leviticus", "The Five Offerings in Leviticus", "The first seven chapters of Leviticus describe what worshipers bring and how priests handle each offering.", "aaron",
    "The order follows the instructions to worshipers in chapters 1–5. The priestly instructions in chapters 6–7 change the order. English translations use several names for the same offerings.", `
Burnt offering|The animal goes up in smoke on the altar, with different provisions for birds.|Leviticus 1
Grain offering|A memorial portion burns; the priests receive the remainder of ordinary grain gifts.|Leviticus 2
Peace or fellowship offering|The fat goes to the altar and worshipers share a meal under time limits.|Leviticus 3;Leviticus 7:11–18
Sin or purification offering|The prescribed gift varies with the offender’s role and means.|Leviticus 4;Leviticus 5:7–13
Guilt or reparation offering|For misuse of holy things, repayment plus a fifth accompanies a ram.|Leviticus 5:14–19`);

  list("tabernacle-furnishings", "Six Furnishings of the Tabernacle", "Walk from the courtyard to the innermost room of the wilderness sanctuary using the placement instructions in Exodus.", "moses",
    "This is a spatial guide, not the construction order or permission for everyone to enter. The ark and its cover are counted together; curtains and smaller utensils are omitted.", `
Bronze altar|The altar for burnt offerings stands near the entrance.|Exodus 40:29
Washbasin|Between the altar and tent, Aaron and his sons wash before serving.|Exodus 40:30–32
Table|On the north side inside the tent, bread is set before the Lord.|Exodus 40:22–23
Gold lampstand|Its lamps face the table from the south side.|Exodus 40:24–25
Incense altar|Fragrant incense burns before the inner curtain.|Exodus 40:26–27
Ark of the covenant|The curtain screens the chest containing the testimony.|Exodus 40:20–21`);

  list("wilderness-journey", "Israel’s Wilderness Journey in Order", "Follow Israel from Egypt to the plains of Moab through selected camps, crises, and turning points.", "exodus",
    "Numbers 33 supplies the itinerary, with other chapters filling in the stories. Most camps cannot be located securely on a modern map. The itinerary includes more stops than this selection.", `
Rameses|Israel leaves the day after Passover.|Numbers 33:3–5
Sea crossing|The people pass through the sea and enter the wilderness.|Numbers 33:8;Exodus 14:21–31
Marah|Bitter water becomes drinkable.|Exodus 15:23–25
Elim|The camp has twelve springs and seventy palms.|Exodus 15:27
Wilderness of Sin|Manna appears on the ground.|Exodus 16:1–15
Rephidim|The people ask Moses for water.|Exodus 17:1–7
Sinai|Israel camps before the mountain and receives covenant instructions.|Exodus 19:1–8
Hazeroth|The camp waits for Miriam to return.|Numbers 12:14–16
Kadesh|The scouts report on Canaan and the congregation refuses to go in.|Numbers 13:25–33;Numbers 14:1–4
Mount Hor|Aaron dies in the fortieth year.|Numbers 33:37–39
Plains of Moab|Israel camps across the Jordan from Jericho.|Numbers 33:48–49`);

  list("pharaohs-in-the-bible", "Pharaohs in the Bible in Order", "Which rulers of Egypt does Scripture actually name? Compare the unnamed pharaohs of Genesis and Exodus with the kings in later records.", "exodus",
    "Selected encounters in narrative order, not an Egyptian king list. Pharaoh is a title. Neither the pharaoh who promoted Joseph nor the one who faced Moses can be identified securely. Proposed Egyptian equivalents below come from historical comparisons.", `
Abram’s Pharaoh|He returns Sarai to Abram during a famine.|Genesis 12:10–20
Joseph’s Pharaoh|He appoints Joseph to manage grain reserves.|Genesis 41:37–49
King who enslaved Israel|A ruler who did not know Joseph imposes forced labor.|Exodus 1:8–14
Pharaoh of the Exodus|A king dies during Moses’ exile. Moses later demands release from Pharaoh.|Exodus 2:23;Exodus 5:1–2
Solomon’s father-in-law|An unnamed Pharaoh gives Gezer as a marriage gift.|1 Kings 9:16
Shishak|Usually identified with Shoshenq I, he raids Jerusalem under Rehoboam.|1 Kings 14:25–26
So|Hoshea seeks Egyptian help. The reading and identification remain uncertain.|2 Kings 17:4
Tirhakah|Called king of Cush here, Taharqa also ruled Egypt. The title may anticipate his reign.|2 Kings 19:9
Necho II|Josiah dies at Megiddo after confronting him.|2 Kings 23:29–35
Hophra|Jeremiah predicts the downfall of this king, also called Apries.|Jeremiah 44:30`);

  list("empires-in-the-bible", "Empires in Bible History in Order", "Seven regional powers frame the story of Israel and Judah, from bondage in Egypt to Roman rule in the New Testament.", "jerusalem-falls",
    "Ordered by prominence in Israel’s story, not founding dates. The powers overlap. The Greek world splits into rival kingdoms after Alexander, so its two entries below describe related periods.", `
Egypt|The opening of Exodus describes the labor imposed on Israel.|Exodus 1:8–14
Assyria|Samaria falls and Israelites are deported.|2 Kings 17:5–6
Neo-Babylonian Empire|Nebuchadnezzar’s forces destroy Jerusalem and its temple.|2 Kings 25:1–12
Persian Empire|Cyrus permits the rebuilding of the Jerusalem temple.|Ezra 1:1–4
Alexander’s Greek empire|First Maccabees looks back on the conquest of Persia.|1 Maccabees 1:1–4
Seleucid kingdom|One successor dynasty, ruling from Syria, imposes religious decrees under Antiochus IV.|1 Maccabees 1:41–50
Roman Empire|Luke places John’s call in the reign of Tiberius.|Luke 3:1–3`);

  list("persian-kings-in-the-bible", "Persian Kings in the Bible in Order", "Sort out the Persian kings behind the rebuilding of the temple, Esther’s court and the rebuilding of Jerusalem’s walls.", "cyrus-decree",
    "Selected rulers in reign order, all dates BC. Ezra 4:6–23 looks ahead before returning to Darius. Ahasuerus is usually identified as Xerxes I. The identity of Daniel’s Darius the Mede is disputed and is not assumed here.", `
Cyrus II|559–530 · After taking Babylon, Cyrus authorizes the return.|Ezra 1:1–4
Darius I|522–486 · A search of the archives confirms Cyrus’s decree.|Ezra 6:1–12
Xerxes I|486–465 · Ahasuerus rules from Susa in Esther’s story.|Esther 1:1–4
Artaxerxes I|465–424 · The king grants Nehemiah leave to repair Jerusalem.|Nehemiah 2:1–8`);

  list("returns-from-exile", "Three Returns from Babylonian Exile", "Zerubbabel, Ezra, and Nehemiah are associated with three different projects in Jerusalem: the temple, the teaching of the law, and the city walls.", "ezra-return",
    "These are traditional groupings from Ezra–Nehemiah, not a count of every migration. Dating Ezra to 458 BC assumes Artaxerxes I; some place him under Artaxerxes II, after Nehemiah.", `
First return · c. 538 BC|Cyrus entrusts temple vessels to Sheshbazzar. Zerubbabel and Jeshua appear among the returning leaders.|Ezra 1:7–11;Ezra 2:1–2
Ezra · c. 458 BC|The scribe travels from Babylon to study, practice, and teach the law.|Ezra 7:6–10
Nehemiah · c. 445 BC|The royal cupbearer secures letters for passage and timber for repairs.|Nehemiah 2:1–9`);

  list("old-testament-prophets", "Old Testament Prophets and Their Messages", "What did each prophet speak about? Read a representative passage from each of the sixteen prophets with a book bearing his name.", "isaiah",
    "This follows Christian Old Testament book order, not dates. The first four are commonly called major prophets because of book length. The Twelve follow. Daniel belongs to the Writings in the Hebrew Bible. Book names need not identify every contributor.", `
Isaiah|Worship without justice for the vulnerable comes under judgment.|Isaiah 1:11–17
Jeremiah|A new covenant will bring forgiveness and an inward law.|Jeremiah 31:31–34
Ezekiel|Dry bones picture the restoration of exiled Israel.|Ezekiel 37:1–14
Daniel|A vision contrasts beastly kingdoms with enduring dominion.|Daniel 7:9–14
Hosea|A parent remembers teaching Ephraim to walk.|Hosea 11:1–9
Joel|A call to return addresses hearts rather than torn garments.|Joel 2:12–17
Amos|Justice should flow like water instead of empty songs.|Amos 5:21–24
Obadiah|Edom is accused of standing by during Judah’s disaster.|Obadiah 1:10–14
Jonah|God questions Jonah’s anger over mercy to Nineveh.|Jonah 4:9–11
Micah|Justice, mercy and humility answer a question about offerings.|Micah 6:6–8
Nahum|Nineveh is charged with violence and deceit.|Nahum 3:1–7
Habakkuk|The prophet asks how long violence will go unanswered.|Habakkuk 1:2–4
Zephaniah|A restored community can rejoice without fear.|Zephaniah 3:14–17
Haggai|The prophet contrasts private houses with a ruined temple.|Haggai 1:2–11
Zechariah|A king comes to Jerusalem riding a donkey.|Zechariah 9:9–10
Malachi|A messenger will prepare the way for judgment.|Malachi 3:1–5`);

  list("high-priests-in-the-bible", "High Priests in the Bible in Order", "Follow the priesthood from Aaron through the temple periods to the high priests who appear in the trial of Jesus and the hearings of Paul.", "aaron",
    "Selected officeholders in narrative order. Genealogies do not supply an uninterrupted succession or exact terms. Former high priests could retain the title, which helps explain references to Annas alongside Caiaphas.", `
Aaron|Moses clothes and anoints his brother for service.|Leviticus 8:6–12
Eleazar|Aaron’s garments pass to his son at Mount Hor.|Numbers 20:25–28
Eli|The priest at Shiloh watches Hannah pray.|1 Samuel 1:9–18
Abiathar|Solomon removes the priest who had shared David’s hardships.|1 Kings 2:26–27
Zadok|Solomon appoints him in Abiathar’s place.|1 Kings 2:35
Jehoiada|He oversees repairs under Joash.|2 Kings 12:7–10
Hilkiah|He finds the book of the law under Josiah.|2 Kings 22:8
Seraiah|The chief priest is captured when Jerusalem falls.|2 Kings 25:18–21
Joshua (Jeshua)|He works with Zerubbabel after the exile.|Haggai 1:1–14
Eliashib|He and the priests rebuild the Sheep Gate.|Nehemiah 3:1
Annas|Jesus is taken first to the father-in-law of Caiaphas.|John 18:12–13;Acts 4:6
Caiaphas|He argues that one should die for the nation.|John 11:47–53
Ananias|Paul appears before him in Jerusalem.|Acts 23:1–5`);

  list("women-of-the-bible", "Women of the Bible in Story Order", "Read about women who shape the biblical story as mothers, prophets, rulers, witnesses, and leaders of households.", "sarah",
    "A selection of named women arranged broadly by story setting. The passages highlight a specific decision or encounter rather than the whole life. The order does not assign precise dates to overlapping stories.", `
Eve|Adam names her the mother of all living.|Genesis 3:20
Sarah|She laughs at the promise of a son.|Genesis 18:9–15
Hagar|She names the God who sees her in the wilderness.|Genesis 16:7–14
Rebekah|She agrees to leave her family and meet Isaac.|Genesis 24:55–61
Leah and Rachel|The sisters debate the mandrakes Reuben found.|Genesis 30:14–16
Shiphrah and Puah|The midwives defy Pharaoh’s order.|Exodus 1:15–21
Miriam|The prophet leads women in song after the crossing.|Exodus 15:20–21
Rahab|She negotiates safety for her family in Jericho.|Joshua 2:8–21
Deborah|The judge summons Barak to lead Israel.|Judges 4:4–10
Ruth and Naomi|Ruth promises to stay with her widowed mother-in-law.|Ruth 1:14–18
Hannah|She prays at Shiloh for a son.|1 Samuel 1:9–18
Abigail|She persuades David not to take revenge.|1 Samuel 25:23–35
Bathsheba|She asks David about Solomon’s succession.|1 Kings 1:15–21
Huldah|Officials seek her counsel about the law book.|2 Kings 22:14–20
Esther|She asks her people to fast before she approaches the king.|Esther 4:13–17
Mary and Elizabeth|The two relatives greet each other during their pregnancies.|Luke 1:39–56
Anna|She speaks about the child Jesus at the temple.|Luke 2:36–38
Martha and Mary|The sisters welcome Jesus into their home.|Luke 10:38–42
Mary Magdalene|She announces that she has seen the risen Lord.|John 20:11–18
Lydia|The cloth merchant opens her home in Philippi.|Acts 16:13–15
Priscilla|She and Aquila explain the way of God to Apollos.|Acts 18:24–26
Phoebe|Paul commends her to the Roman church.|Romans 16:1–2`);

  list("roman-emperors", "Roman Emperors of New Testament Times", "Who was Caesar at Jesus’ birth, at the beginning of John’s ministry and when Paul appealed to Rome? Compare the first century’s rulers with the New Testament record.", "nativity",
    "Reign order from Augustus through the end of the first century. Only Augustus, Tiberius, and Claudius are explicitly named as emperors here. Other passages illustrate context, not direct mentions. The three short reigns before Vespasian share one entry.", `
Augustus · 27 BC–AD 14|Luke names him in connection with the census. The dating of that census is disputed.|Luke 2:1–3
Tiberius · AD 14–37|Luke dates John the Baptist’s call to his fifteenth year.|Luke 3:1–3
Caligula · AD 37–41|His reign falls in the early years of the church. Acts does not name him.|Acts 9:31
Claudius · AD 41–54|Acts mentions a famine and his order expelling Jews from Rome.|Acts 11:28;Acts 18:2
Nero · AD 54–68|The Caesar to whom Paul appeals on the usual dating of Acts.|Acts 25:10–12
Galba, Otho and Vitellius · AD 68–69|Three successive emperors during the Jewish revolt, before the temple’s destruction foretold in Mark.|Mark 13:1–2
Vespasian · AD 69–79|His son Titus leads the siege of Jerusalem in AD 70. Luke records a warning about a siege.|Luke 21:20–24
Titus · AD 79–81|The former commander succeeds his father nine years after Jerusalem’s fall.|Luke 19:41–44
Domitian · AD 81–96|A common dating places John’s vision late in this reign; an earlier date also has advocates.|Revelation 1:9–11
Nerva · AD 96–98|His short reign follows the usual date for the letters to the seven churches.|Revelation 1:4
Trajan · AD 98–117|His reign crosses into the second century, beyond the chart’s dates for New Testament writings.|Revelation 22:18–21`);

  list("herods-in-the-bible", "The Herods in the Bible", "Which Herod received the wise men, which heard John the Baptist, and which listened to Paul? Follow three generations of the ruling family and a fourth in Acts.", "nativity",
    "Selected rulers grouped by generation. Herod the Great’s sons governed different territories at the same time. The name Herod or the title king alone does not identify the person.", `
Herod the Great|The king in Jerusalem questions the visitors from the east.|Matthew 2:1–8
Archelaus|His rule in Judea helps explain Joseph’s move to Galilee.|Matthew 2:22–23
Herod Antipas|The tetrarch of Galilee imprisons John and later questions Jesus.|Luke 3:19–20;Luke 23:6–12
Philip the tetrarch|Another son rules Iturea and Trachonitis.|Luke 3:1
Herod Agrippa I|The Great’s grandson executes James and imprisons Peter.|Acts 12:1–4
Agrippa II|Agrippa I’s son hears Paul’s defense before Festus.|Acts 25:13–22;Acts 26:24–32`);

  list("twelve-disciples", "The Twelve Disciples of Jesus", "Learn the names of the original twelve apostles, how to distinguish the two Simons and two Jameses, and where each appears in the Gospels.", "jesus",
    "Matthew 10:2–4 gives this order, not the order of calling. Compare Mark 3:16–19 and Luke 6:14–16. Many others followed Jesus. Matthias replaced Judas Iscariot after the ascension (Acts 1:26).", `
Simon Peter|Andrew’s brother, also called Cephas.|John 1:40–42
Andrew|He brings Simon to Jesus.|John 1:40–42
James son of Zebedee|He leaves his father’s boat with John.|Matthew 4:21–22
John|James’s brother; Mark calls the pair Sons of Thunder.|Mark 3:17
Philip|From Bethsaida, he invites Nathanael to come and see.|John 1:43–46
Bartholomew|Paired with Philip in Matthew. Identification with Nathanael remains a tradition.|Matthew 10:3
Thomas|Also called Didymus, meaning twin.|John 20:24–29
Matthew|Matthew’s list identifies him as the tax collector.|Matthew 9:9;Matthew 10:3
James son of Alphaeus|His father’s name distinguishes him from John’s brother.|Mark 3:18
Thaddaeus|Often identified with Judas of James in Luke’s list.|Mark 3:18;Luke 6:16
Simon the Zealot|Also called the Cananaean, distinct from Peter.|Matthew 10:4;Luke 6:15
Judas Iscariot|He arranges to betray Jesus.|Matthew 26:14–16`);

  list("miracles-of-jesus", "Miracles of Jesus in Order", "Follow Jesus’ miracles from the wedding at Cana to breakfast beside the lake, with Gospel passages for each encounter.", "jesus",
    "This is one approximate harmony. The Gospels often arrange the same works differently. Parallel accounts count once, group summaries are omitted, and the resurrection of Jesus himself is treated separately. John 20:30 says many signs went unrecorded.", `
Water into wine|At Cana the servants fill six stone jars.|John 2:1–11
An official’s son|The father learns the fever left when Jesus spoke.|John 4:46–54
A man in the synagogue|An unclean spirit comes out at Capernaum.|Mark 1:21–28
Peter’s mother-in-law|Her fever leaves and she gets up to serve.|Mark 1:29–31
A great catch of fish|Simon’s partners help with nets full to breaking.|Luke 5:1–11
A man with leprosy|Jesus touches him and sends him to the priest.|Mark 1:40–45
A paralyzed man|Four people lower him through a roof.|Mark 2:1–12
The man at Bethesda|After 38 years of illness he carries his mat away.|John 5:1–15
A withered hand|Jesus restores it in the synagogue on the Sabbath.|Mark 3:1–6
A centurion’s servant|The officer trusts Jesus to give the order from a distance.|Matthew 8:5–13;Luke 7:1–10
The widow’s son at Nain|Jesus stops a funeral procession and returns the son alive.|Luke 7:11–17
A blind and mute man|His healing sparks a dispute over the source of Jesus’ power.|Matthew 12:22–28
The storm stilled|The disciples wake Jesus as water fills their boat.|Mark 4:35–41
The man among the tombs|Spirits enter a herd of pigs. Matthew mentions two men.|Mark 5:1–20;Matthew 8:28–34
A woman bleeding for twelve years|She touches Jesus’ clothing on the way to Jairus’s house.|Mark 5:25–34
Jairus’s daughter|Jesus takes the girl’s hand and tells her to rise.|Mark 5:21–24;Mark 5:35–43
Two blind men|They call him Son of David and follow him indoors.|Matthew 9:27–31
A man unable to speak|The man speaks after a demon leaves.|Matthew 9:32–34
Feeding the five thousand|All four Gospels describe five loaves and two fish.|Matthew 14:13–21;Mark 6:30–44;Luke 9:10–17;John 6:1–14
Walking on water|Jesus approaches the boat; Matthew includes Peter’s attempt.|Matthew 14:22–33;John 6:16–21
A Gentile woman’s daughter|Near Tyre a mother pleads for her child at home.|Mark 7:24–30
A deaf man|His ears open and his speech becomes clear.|Mark 7:31–37
Feeding the four thousand|Seven baskets remain from seven loaves and a few fish.|Mark 8:1–10
A blind man at Bethsaida|At first he sees people like walking trees.|Mark 8:22–26
A boy with a spirit|The father asks for help with his unbelief.|Mark 9:14–29
The temple tax|Jesus tells Peter where to find a coin. Matthew ends before the catch.|Matthew 17:24–27
A man born blind|He washes in the pool of Siloam.|John 9:1–12
A woman bent over|Jesus straightens her back after eighteen years.|Luke 13:10–17
A man with swelling|Jesus heals him at a Sabbath meal.|Luke 14:1–6
Lazarus|Jesus calls him from a tomb at Bethany.|John 11:38–44
Ten men with leprosy|Only a Samaritan returns to give thanks.|Luke 17:11–19
Bartimaeus near Jericho|Mark names the beggar. Matthew mentions two blind men.|Mark 10:46–52;Matthew 20:29–34
The fig tree|The disciples see it withered after Jesus speaks against it.|Mark 11:12–14;Mark 11:20–25
The servant’s ear|Luke records the healing at Jesus’ arrest; John names Malchus.|Luke 22:49–51;John 18:10
The catch after the resurrection|The disciples count 153 fish and share breakfast.|John 21:1–14`);

  list("parables-of-jesus", "Parables of Jesus in Order", "Find the stories of the good Samaritan, the lost son, the sower, and other parables, with a reading question or key detail for each.", "jesus",
    "Reading order, not a reconstructed speaking schedule: Matthew first, then additional stories from Mark and Luke. This selection includes short comparisons, combines most parallels, and keeps the talents and minas separate because their settings differ. Counts vary with the definition of parable.", `
Two builders|What distinguishes hearing from doing?|Matthew 7:24–27;Luke 6:46–49
New cloth and new wine|A patch tears and old skins burst.|Matthew 9:16–17
Children in the marketplace|Neither a wedding tune nor a funeral song satisfies the crowd.|Matthew 11:16–19
The sower|Four soils receive the same seed.|Matthew 13:3–23;Mark 4:1–20;Luke 8:4–15
Wheat and weeds|Why wait until harvest to separate them?|Matthew 13:24–30;Matthew 13:36–43
Mustard seed|A small beginning makes room for nesting birds.|Matthew 13:31–32;Mark 4:30–32
Leaven|A woman mixes yeast through a large batch of flour.|Matthew 13:33;Luke 13:20–21
Hidden treasure|Joy prompts the finder to buy a field.|Matthew 13:44
Pearl of great price|A merchant searching for pearls sells everything for one.|Matthew 13:45–46
The net|Sorting happens on the shore after the catch.|Matthew 13:47–50
The householder|A trained scribe brings out old and new treasures.|Matthew 13:51–52
Lost sheep|Compare Matthew’s concern for little ones with Luke’s joy over repentance.|Matthew 18:12–14;Luke 15:3–7
Unforgiving servant|Compare the two debts and the two pleas for time.|Matthew 18:21–35
Workers in the vineyard|Late arrivals receive the same pay as early workers.|Matthew 20:1–16
Two sons|Which son actually does his father’s will?|Matthew 21:28–32
Wicked tenants|The tenants reject the owner’s servants and son.|Matthew 21:33–46;Mark 12:1–12;Luke 20:9–19
Wedding banquet|Guests refuse a royal invitation; others come from the roads.|Matthew 22:1–14
The budding fig tree|New leaves signal the approaching season.|Matthew 24:32–35
Faithful and wicked servants|What happens when the master seems delayed?|Matthew 24:45–51
Ten bridesmaids|All fall asleep but only five have spare oil.|Matthew 25:1–13
Talents|Three servants account for different sums entrusted to them.|Matthew 25:14–30
Sheep and goats|Both groups ask when they encountered the king.|Matthew 25:31–46
Lamp on a stand|What is hidden will be brought to light.|Mark 4:21–25
Seed growing secretly|The farmer sleeps while growth continues.|Mark 4:26–29
The absent master|Each servant has work while the doorkeeper watches.|Mark 13:33–37
Two debtors|Which forgiven debtor will love more?|Luke 7:41–50
Good Samaritan|The question shifts from identifying a neighbor to acting as one.|Luke 10:25–37
Friend at midnight|A host needs three loaves for a traveler.|Luke 11:5–13
Rich fool|Bigger barns cannot guarantee another night.|Luke 12:13–21
Watchful servants|The returning master serves the waiting servants.|Luke 12:35–40
Barren fig tree|A gardener requests one more year.|Luke 13:6–9
Places of honor|Choosing a lower seat leaves room for the host to act.|Luke 14:7–11
Great banquet|Excuses from invited guests lead to a wider invitation.|Luke 14:15–24
Tower builder and king|Two plans illustrate counting the cost.|Luke 14:28–33
Lost coin|A woman lights a lamp and sweeps until she finds one coin.|Luke 15:8–10
Prodigal son|The father goes out to meet both sons. How will the elder respond?|Luke 15:11–32
Shrewd manager|A dismissed manager revises debts to find future hospitality.|Luke 16:1–13
Rich man and Lazarus|A gate in life gives way to a gulf after death.|Luke 16:19–31
Servants on duty|Does doing what was commanded put the master in debt?|Luke 17:7–10
Persistent widow|An unjust judge finally hears her demand for justice.|Luke 18:1–8
Pharisee and tax collector|Two prayers in the temple end differently.|Luke 18:9–14
Ten minas|A nobleman leaves to receive a kingdom and returns for accounts.|Luke 19:11–27`);

  list("beatitudes", "The Beatitudes in Order", "Jesus opens the Sermon on the Mount with blessings. Read who receives each blessing and what is promised.", "jesus",
    "Matthew 5:3–10 has eight blessings framed by the kingdom of heaven. Verses 11–12 address the listeners directly and are sometimes counted as a ninth. Luke 6:20–26 pairs four blessings with four woes.", `
Poor in spirit|The kingdom of heaven belongs to them.|Matthew 5:3
Those who mourn|They will be comforted.|Matthew 5:4
The meek|They will inherit the earth.|Matthew 5:5;Psalm 37:11
Those hungry and thirsty for righteousness|They will be filled.|Matthew 5:6
The merciful|They will receive mercy.|Matthew 5:7
The pure in heart|They will see God.|Matthew 5:8
Peacemakers|They will be called children of God.|Matthew 5:9
Those persecuted for righteousness|The kingdom promise returns, followed by words to those insulted for Jesus’ sake.|Matthew 5:10–12`);

  list("seven-i-am-statements", "Seven “I Am” Statements of Jesus in John", "Bread, light, a gate, a shepherd, resurrection, a way, and a vine: follow the images Jesus uses to describe himself in John.", "jesus",
    "These are the seven commonly grouped descriptions in first appearance order. Repetitions count once. Sayings without an image, such as John 8:58, are a separate group.", `
Bread of life|The crowd seeks more bread after the feeding.|John 6:35
Light of the world|Jesus contrasts following him with walking in darkness.|John 8:12
Door or gate|The sheep enter and find pasture.|John 10:7–9
Good shepherd|Unlike a hired hand, the shepherd lays down his life.|John 10:11–15
Resurrection and life|Jesus speaks to Martha before raising Lazarus.|John 11:23–27
Way, truth and life|Thomas asks how the disciples can know the way.|John 14:5–7
True vine|Branches bear fruit by remaining in the vine.|John 15:1–8`);

  list("seven-last-words", "Seven Last Sayings of Jesus on the Cross", "Compare the words spoken from the cross in Matthew, Mark, Luke, and John, and the psalms echoed in two of them.", "crucifixion",
    "The traditional devotional sequence combines four accounts. No Gospel gives all seven or fixes their combined order. The opening prayer in Luke 23:34 is absent from some early manuscripts.", `
Forgiveness|Jesus asks the Father to forgive those who do not know what they are doing.|Luke 23:34
Paradise|He answers the criminal who asks to be remembered.|Luke 23:39–43
Mother and son|He entrusts his mother and the beloved disciple to one another.|John 19:25–27
Forsaken|Matthew and Mark record the opening cry of Psalm 22.|Matthew 27:46;Mark 15:34;Psalm 22:1
Thirst|He speaks of thirst and receives sour wine.|John 19:28–29
Completion|John ends with “It is finished.”|John 19:30
Trust|Luke ends with Jesus committing his spirit to the Father.|Luke 23:46;Psalm 31:5`);

  list("resurrections-in-the-bible", "Resurrections in the Bible in Order", "From Elijah’s prayer for a widow’s son to the gathering in Troas, these passages describe people returning to life.", "lazarus",
    "These are story accounts, excluding visions and future promises. The New Testament distinguishes Jesus’ resurrection from a return to ordinary mortal life (Romans 6:9). Matthew’s group is counted as one episode.", `
Widow’s son at Zarephath|Elijah prays and carries the living child downstairs.|1 Kings 17:17–24
Shunammite woman’s son|Elisha prays and the boy sneezes seven times.|2 Kings 4:32–37
Man in Elisha’s tomb|A body touches the prophet’s bones and stands up.|2 Kings 13:20–21
Widow’s son at Nain|Jesus tells the young man to rise.|Luke 7:11–17
Jairus’s daughter|Jesus tells her family to give her food.|Mark 5:35–43
Lazarus|He comes out still wrapped in grave clothes.|John 11:38–44
Jesus|The women find the tomb empty and meet Jesus.|Matthew 28:1–10
Saints in Jerusalem|Matthew connects opened tombs with Jesus’ death and appearances with his resurrection.|Matthew 27:50–53
Tabitha (Dorcas)|Peter prays in an upstairs room in Joppa.|Acts 9:36–42
Eutychus|Luke says he was picked up dead after a fall; Paul then says life is in him.|Acts 20:7–12`);

  list("new-testament-writers", "Writers of the New Testament", "Who wrote the 27 books of the New Testament? Separate names in the text from traditional attributions and the anonymous voice of Hebrews.", "paul",
    "Grouped by conventional attribution in order of first book. The four Gospels do not name their authors in the narrative. Shared names do not necessarily mean a shared author, especially across the writings associated with John.", `
Matthew|Tradition associates the first Gospel with the tax collector whose call it describes.|Matthew 9:9
Mark|Early tradition links this Gospel to Peter through Mark, whom Peter calls his son.|Mark 1:1;1 Peter 5:13
Luke|Luke and Acts address Theophilus. Tradition identifies the writer as the physician named in Colossians.|Luke 1:1–4;Acts 1:1–2;Colossians 4:14
John|Tradition groups the fourth Gospel, three letters, and Revelation. The Gospel cites an unnamed beloved disciple, two letters say “the elder,” and Revelation names John.|John 21:24;2 John 1:1;3 John 1:1;Revelation 1:4
Paul|Thirteen letters from Romans through Philemon name Paul. Scholars debate several, especially 1–2 Timothy and Titus.|Romans 1:1;1 Timothy 1:1;Philemon 1:1
Unknown writer of Hebrews|The writer starts with God speaking rather than a personal greeting. No proposal has won consensus.|Hebrews 1:1–4;Hebrews 13:22–25
James|The letter names James, usually understood as Jesus’ brother, without specifying his family.|James 1:1;Galatians 1:19
Peter|Both letters name the apostle. The authorship of 2 Peter in particular is disputed.|1 Peter 1:1;2 Peter 1:1
Jude|He calls himself James’s brother, often linked to the family named in Mark.|Jude 1:1;Mark 6:3`);

  list("resurrection-appearances", "Appearances of Jesus after the Resurrection", "Who saw the risen Jesus? Compare the women at the tomb, the disciples in Jerusalem and Galilee, and Paul’s list of witnesses.", "ascension",
    "The Gospel scenes come first in rough story order. Paul’s summary follows separately and overlaps with the Gospels. He includes his own later encounter, outside the forty days described in Acts 1:3.", `
Mary Magdalene|She recognizes Jesus when he calls her by name.|John 20:11–18
Women leaving the tomb|They take hold of his feet and receive a message for the brothers.|Matthew 28:8–10
Two travelers|They recognize him at the breaking of bread in Emmaus.|Luke 24:13–35
Disciples behind closed doors|Jesus shows his hands and side on the first evening.|John 20:19–23
Thomas with the disciples|Thomas is present at the next visit.|John 20:24–29
Seven disciples by the lake|Breakfast follows a night of unsuccessful fishing.|John 21:1–14
The eleven on a mountain|In Galilee Jesus commissions them to make disciples.|Matthew 28:16–20
Witnesses near Bethany|Jesus blesses them as he departs.|Luke 24:50–53
Cephas, the Twelve and a larger gathering|Paul mentions more than five hundred at once without naming a location.|1 Corinthians 15:5–6
James and all the apostles|Paul distinguishes James from the wider group.|1 Corinthians 15:7
Paul|He places his own encounter last.|1 Corinthians 15:8;Acts 9:1–9`);

  list("pauls-missionary-journeys", "Paul’s Missionary Journeys in Order", "Track Paul from Antioch through Asia Minor, Macedonia, and Greece, then follow his final voyage in Acts as a prisoner.", "journey-1",
    "Acts does not number the journeys. The usual division marks three mission circuits and a separate voyage to Rome. Dates are approximate. A proposed later mission to Spain (Romans 15:24) is not narrated in Acts.", `
First journey · c. AD 46–48|Barnabas and Paul sail to Cyprus, then visit Pisidian Antioch, Iconium, Lystra, and Derbe before retracing their route.|Acts 13–14
Second journey · c. AD 49–52|Paul and Silas travel overland. The mission crosses to Philippi and continues to Thessalonica, Athens, and Corinth.|Acts 15:36–18:22
Third journey · c. AD 53–57|A long stay in Ephesus precedes visits to Macedonia and Greece. Paul meets the Ephesian elders at Miletus en route to Jerusalem.|Acts 18:23–21:16
Voyage to Rome · c. AD 60–61|From Caesarea, Paul sails under guard, survives shipwreck on Malta, and finally reaches Rome.|Acts 27:1–28:16`);

  list("companions-of-paul", "Paul’s Companions and Coworkers", "Meet the people who traveled with Paul, opened homes, carried news, and supported congregations across the Roman world.", "paul",
    "Selected coworkers introduced in Acts first, then others from the letters. Being a partner in ministry does not mean someone accompanied Paul on every journey.", `
Barnabas|He introduces Saul to the apostles in Jerusalem.|Acts 9:26–28
John Mark|He assists in Cyprus but leaves the party at Perga.|Acts 13:4–5;Acts 13:13
Silas|Paul chooses him after parting from Barnabas.|Acts 15:36–41
Timothy|He joins the mission in the region of Lystra.|Acts 16:1–5
Lydia|Her household welcomes the travelers in Philippi.|Acts 16:14–15
Priscilla and Aquila|The couple share Paul’s trade in Corinth and sail with him.|Acts 18:1–3;Acts 18:18
Apollos|He teaches in Achaia. Paul compares their work to planting and watering.|Acts 18:24–28;1 Corinthians 3:6
Aristarchus|He sails with Paul toward Rome.|Acts 27:1–2
Phoebe|Paul asks the Romans to help this benefactor from Cenchreae.|Romans 16:1–2
Titus|He brings encouraging news from Corinth.|2 Corinthians 7:5–7
Epaphroditus|He delivers the Philippians’ gift.|Philippians 4:18
Tychicus|He carries personal news and encouragement.|Colossians 4:7–9
Luke|Paul lists him among fellow workers.|Philemon 1:23–24`);

  list("fruit-of-the-spirit", "The Nine Fruits of the Spirit in Order", "Paul describes nine qualities in Galatians 5:22–23. Compare each one with a passage showing what it looks like in a community.", "paul",
    "Paul uses the singular “fruit.” These nine English terms follow the Greek sequence. Older translations use words such as longsuffering and temperance. The linked passages illustrate the qualities beyond Galatians 5.", `
Love|Serve one another rather than using freedom selfishly.|Galatians 5:13–14
Joy|Rejoice with those who rejoice.|Romans 12:15
Peace|Pursue what builds up others.|Romans 14:19
Patience|Bear with one another in love.|Ephesians 4:2
Kindness|Replace bitterness with compassion and forgiveness.|Ephesians 4:31–32
Goodness|Do good to everyone as opportunity arises.|Galatians 6:9–10
Faithfulness|The Greek word can also mean faith. A steward must be trustworthy.|1 Corinthians 4:1–2
Gentleness|Restore someone caught in wrongdoing with care.|Galatians 6:1
Self-control|Paul compares discipline to an athlete’s training.|1 Corinthians 9:24–27;Galatians 5:22–23`);

  list("spiritual-gifts", "Spiritual Gifts in the New Testament", "Compare the gifts and ministries in Romans, 1 Corinthians, Ephesians, and 1 Peter. Each passage puts different examples in the foreground.", "paul",
    "Grouped by passage in Bible order rather than merged into a fixed count. Some lists name activities, others people who serve. Christians differ over how particular gifts operate today.", `
Romans · Serving one body|Prophecy, service, teaching, encouragement, giving, leadership, and mercy.|Romans 12:4–8
1 Corinthians · Work of one Spirit|Wisdom, knowledge, faith, healings, miracles, prophecy, discernment of spirits, tongues, and interpretation.|1 Corinthians 12:4–11
1 Corinthians · Roles in the church|Apostles, prophets, teachers, miracles, healings, helping, administration, and tongues. Paul asks whether everyone has the same role.|1 Corinthians 12:27–31
Ephesians · Equipping others|Apostles, prophets, evangelists, pastors, and teachers prepare the community for service.|Ephesians 4:11–16
1 Peter · Stewardship|Speaking and serving illustrate how to use a gift for others.|1 Peter 4:10–11`);

  list("armor-of-god", "The Six Pieces of the Armor of God", "In Ephesians 6 Paul uses an extended metaphor for standing firm. Read the six images beside related passages on truth, faith, and peace.", "paul",
    "The list follows Ephesians 6:14–17. Prayer follows in verse 18 as an ongoing practice, not a separately named piece. Verse 12 specifies that the struggle is not against flesh and blood.", `
Belt of truth|Earlier in the letter Paul calls neighbors to speak truthfully.|Ephesians 6:14;Ephesians 4:25
Breastplate of righteousness|Isaiah uses the same image of God acting for justice.|Ephesians 6:14;Isaiah 59:17
Shoes of readiness|The image joins readiness with the good news of peace.|Ephesians 6:15;Isaiah 52:7
Shield of faith|The picture of extinguished darts emphasizes trust.|Ephesians 6:16
Helmet of salvation|Another letter speaks of the hope of salvation.|Ephesians 6:17;1 Thessalonians 5:8
Sword of the Spirit|The passage identifies this image as God’s word and turns to prayer.|Ephesians 6:17–18`);

  list("seven-churches-of-revelation", "The Seven Churches of Revelation in Order", "Follow the messages to seven congregations in the Roman province of Asia, in what is now western Turkey.", "revelation",
    "Revelation 1:11 names the cities in the order of chapters 2–3. The list summarizes the situations addressed to these churches without assuming they represent successive ages of church history.", `
Ephesus|Praised for endurance and testing claims, but called to return to its first love.|Revelation 2:1–7
Smyrna|Poor yet called rich, the church faces imprisonment and is urged to remain faithful.|Revelation 2:8–11
Pergamum|The church held fast when Antipas died but tolerates harmful teaching.|Revelation 2:12–17
Thyatira|Love and service have grown, yet the church tolerates a teacher called Jezebel.|Revelation 2:18–29
Sardis|Its reputation for life masks a need to wake up and strengthen what remains.|Revelation 3:1–6
Philadelphia|Despite little strength it kept the word and receives an open door.|Revelation 3:7–13
Laodicea|A lukewarm congregation sees wealth where the speaker sees poverty.|Revelation 3:14–22`);

  list("seven-seals", "The Seven Seals of Revelation in Order", "What happens as the Lamb opens the scroll? Follow the four riders, the appeal for justice, the shaking of the heavens, and the silence that follows.", "revelation",
    "This follows the order John sees in Revelation 6–8, not a proposed timetable for world events. Chapter 7 interrupts the sequence with two scenes of people before the seventh seal opens.", `
White horse|A crowned rider goes out conquering. Interpreters disagree about his identity.|Revelation 6:1–2
Red horse|Peace is taken from the earth.|Revelation 6:3–4
Black horse|A rider holds scales while a voice announces grain prices.|Revelation 6:5–6
Pale horse|Death rides and Hades follows.|Revelation 6:7–8
Witnesses under the altar|They ask how long until justice comes.|Revelation 6:9–11
Cosmic upheaval|An earthquake and darkened sun lead people to seek hiding places.|Revelation 6:12–17
Silence in heaven|About half an hour of silence precedes the trumpets.|Revelation 8:1–6`);

  list("seven-trumpets", "The Seven Trumpets of Revelation in Order", "The first four trumpet calls affect land, sea, fresh water, and the sky. The last three are introduced as woes.", "revelation",
    "Read in vision order from Revelation 8 to 11. The little scroll and two witnesses appear between the sixth and seventh calls. Whether the trumpets and bowls describe overlapping events is debated.", `
Earth|Hail and fire mixed with blood fall on the earth.|Revelation 8:7
Sea|Something like a burning mountain falls into the sea.|Revelation 8:8–9
Rivers and springs|A star called Wormwood makes water bitter.|Revelation 8:10–11
Heavenly lights|A third of the sun, moon, and stars is darkened.|Revelation 8:12–13
First woe|Locusts emerge from smoke rising from the abyss.|Revelation 9:1–12
Second woe|Four angels bound at the Euphrates are released.|Revelation 9:13–21;Revelation 11:14
Seventh call|Voices proclaim the kingdom of the Lord and his Christ.|Revelation 11:15–19`);

  list("seven-bowls", "The Seven Bowls of Revelation in Order", "Revelation 16 describes seven bowls, called vials in the King James Version. Compare their targets with the earlier trumpet visions.", "revelation",
    "The order follows the chapter, not dates assigned to its images. The sea and rivers recall the first plague in Exodus 7. Unlike the trumpet visions, the sea judgment here is not limited to a third.", `
Earth|Sores affect those bearing the beast’s mark.|Revelation 16:1–2
Sea|The sea becomes like blood and every living thing in it dies.|Revelation 16:3
Rivers and springs|The fresh waters turn to blood and an angel speaks of justice.|Revelation 16:4–7
Sun|People suffer intense heat but do not repent.|Revelation 16:8–9
Throne of the beast|Darkness covers the kingdom.|Revelation 16:10–11
Euphrates|The river dries up and the vision names Armageddon.|Revelation 16:12–16
Air|A voice announces completion amid earthquake and hail.|Revelation 16:17–21`);
};
