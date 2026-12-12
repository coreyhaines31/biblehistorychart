// Rows are chart IDs or [time, heading, explanation, passage, chart ID].
// Relative labels keep narrative sequences separate from reconstructed dates.
module.exports = ({ add, BY, esc, fmtRange, refLink }) => {
  const pages = new Map();
  const timeline = (slug, title, ids, lede, note, related, rows) => {
    pages.set(slug, { slug, title, ids: ids.split(' '), lede, note, related, rows, category: 'timelines' });
  };
  const religion = (...args) => {
    timeline(...args);
    pages.get(args[0]).category = 'religions';
  };

  const patriarchs = 'Genesis gives ages rather than BC dates. The main chart counts back from an early Exodus and a 430-year stay in Egypt. Neither that starting point nor the length of the stay is settled.';
  const exodus = 'The chart uses 1446 BC, counting back 480 years from Solomon’s temple project (1 Kings 6:1). Other proposals put the departure in the 1200s BC. The date, scale, and route remain disputed.';
  const gospel = 'Luke dates John’s preaching by Tiberius’ reign (Luke 3:1). The Gospel writers arrange some episodes differently. The chart uses AD 30 for the crucifixion; AD 33 is another common proposal.';
  const acts = 'Acts gives lengths of stays more often than calendar years. Gallio’s term as proconsul in Achaia around AD 51–52 helps date Paul’s visit to Corinth (Acts 18:12). Earlier dates in particular are estimates.';

  timeline('old-testament', 'Old Testament Timeline', 'creation exodus division jerusalem-falls walls',
    'Follow the story from Eden to a rebuilt Jerusalem. The shift from one kingdom to two explains why Kings alternates between Samaria and Jerusalem.',
    'The first entries follow the story rather than assigning years to Genesis. The monarchy dates are reconstructions; Assyrian records give firmer anchors for the later kings. This follows the narrative, not the order or composition dates of the books.',
    'genesis exodus israel babylonian-captivity silent-years', [
      ['Beginnings', 'Creation and scattering', 'Eden, the Flood, and Babel frame the question of how the nations came to be.', 'Genesis 1–11', 'creation'],
      ['Patriarchs', 'One family', 'Abraham is promised descendants and land. By the end of Genesis his grandson Jacob’s family is in Egypt.', 'Genesis 12:1–9', 'abraham'],
      ['Exodus', 'A people under covenant', 'After leaving Egypt, the people gather at Sinai to hear the terms of the covenant.', 'Exodus 19–24', 'sinai'],
      ['Before the kings', 'Life in the land', 'Joshua leads the crossing of the Jordan. Judges describes regional leaders in times of crisis.', 'Judges 2:6–23', 'judges'],
      'saul-anointed', 'jerusalem-taken', 'first-temple', 'division', 'samaria-falls', 'jerusalem-falls', 'cyrus-decree', 'second-temple', 'walls'
    ]);
  timeline('new-testament', 'New Testament Timeline', 'nativity pentecost paul-rome revelation',
    'The Gospels tell overlapping stories about Jesus. Acts continues Luke’s account into the decades when Paul wrote to churches around the Mediterranean.',
    gospel + ' Revelation is often placed in the 90s, though some place it before AD 70.',
    'jesus acts paul early-church history-of-the-bible', [
      'nativity', 'baptism', 'transfiguration', 'crucifixion', 'ascension', 'pentecost', 'conversion', 'council',
      ['AD 50s', 'Letters in circulation', 'Paul asks the Thessalonians to have his letter read aloud to the whole congregation.', '1 Thessalonians 5:27', 'bk-paul'],
      'paul-rome', 'temple-destroyed', 'revelation'
    ]);
  timeline('genesis', 'Genesis Timeline', 'creation abraham jacob joseph',
    'Genesis narrows its focus from all humanity to a family of brothers. Watch how often it is the younger child who carries the story forward.',
    patriarchs, 'creation-to-flood noahs-ark abraham jacob joseph', [
      ['Chapters 1–3', 'Eden', 'Humans bear God’s image but lose access to the tree of life.', 'Genesis 3:22–24', 'creation'],
      ['4–5', 'Two family lines', 'Cain builds a city. The genealogy through Seth leads to Noah.', 'Genesis 4–5'],
      ['6–9', 'A new beginning', 'The family leaving the ark hears a command to multiply that echoes creation.', 'Genesis 9:1–17', 'flood'],
      ['10–11', 'Many nations', 'The table of nations and the tower story give way to the line of Shem.', 'Genesis 11', 'babel'],
      ['12–25', 'Abraham and Sarah', 'The promised child Isaac arrives after the birth of Ishmael.', 'Genesis 21:1–21', 'isaac'],
      ['25–36', 'Jacob and Esau', 'Jacob gains the blessing, flees, and returns with a household of his own.', 'Genesis 33', 'jacob'],
      ['37–50', 'Joseph and his brothers', 'The brother sold into Egypt becomes the one who can keep the family alive there.', 'Genesis 50:15–26', 'joseph']
    ]);
  timeline('creation-to-flood', 'Creation to the Flood Timeline', 'creation adam noah flood',
    'Why do some Bibles give 1,656 years from Adam to the Flood? Add each father’s age at the birth of the next named son in Genesis 5, then Noah’s age when the waters came.',
    'These are elapsed years in a continuous reading of the Masoretic Hebrew genealogy, not measured ages of the earth. Greek and Samaritan texts give different numbers. Many readers do not treat the genealogy as a complete chronology.',
    'genesis noahs-ark', [
      ['Year 0', 'Adam', 'Start the count with Adam. Only the age up to the next birth counts toward the sum.', 'Genesis 5:1–5', 'adam'],
      ['130', 'Seth', 'Adam is 130 when Seth is born. The remaining 800 years of Adam’s life overlap his descendants.', 'Genesis 5:3–5', 'seth'],
      ['235–460', 'Enosh to Jared', 'Add 105 for Enosh, 90 for Kenan, 70 for Mahalalel, and 65 for Jared.', 'Genesis 5:6–20'],
      ['622', 'Enoch', 'Jared is 162 when Enoch is born.', 'Genesis 5:18–24', 'enoch'],
      ['687', 'Methuselah', 'Enoch is 65. Methuselah’s lifespan of 969 years ends in the Flood year by this count; the passage does not say how he died.', 'Genesis 5:21–27', 'methuselah'],
      ['874', 'Lamech', 'Methuselah is 187 at the next birth.', 'Genesis 5:25–27', 'lamech'],
      ['1,056', 'Noah', 'Lamech names his son at age 182, hoping for relief from toil.', 'Genesis 5:28–32', 'noah'],
      ['1,656', 'The Flood', 'Add 600 years to Noah’s birth. His sons’ ages are unnecessary for this calculation.', 'Genesis 7:6', 'flood']
    ]);
  timeline('noahs-ark', 'Noah’s Ark Timeline', 'noah flood',
    'The rain lasts forty days, but Noah’s family stays aboard far longer. Genesis dates the stages by Noah’s age, month, and day.',
    'The forty days of rain fall within the longer period of high water. Adding every duration as a separate block would count time twice. Genesis does not say how many years construction took.',
    'creation-to-flood genesis', [
      ['Before the rain', 'Building and provisions', 'Noah receives dimensions for the ark and instructions to store food for people and animals.', 'Genesis 6:13–22'],
      ['Year 600 · 2/17', 'The waters break out', 'The springs open and rain begins. The family and animals take shelter.', 'Genesis 7:11–16', 'flood'],
      ['40 days', 'The ark floats', 'Rising water lifts the ark clear of the land.', 'Genesis 7:17–24'],
      ['7/17', 'The ark rests', 'As the waters recede after 150 days, the ark settles on the mountains of Ararat.', 'Genesis 8:1–4'],
      ['10/1', 'Peaks emerge', 'The mountaintops are visible before the ground below is habitable.', 'Genesis 8:5'],
      ['Later', 'A raven and a dove', 'Noah opens the window. On its second trip the dove returns with an olive leaf; on its third it stays away.', 'Genesis 8:6–12'],
      ['Year 601 · 1/1', 'The covering comes off', 'Noah sees the surface drying but does not yet leave.', 'Genesis 8:13'],
      ['2/27', 'Dry ground', 'God tells the family to leave with the animals. Noah builds an altar.', 'Genesis 8:14–22', 'noah']
    ]);
  timeline('abraham', 'Life of Abraham Timeline', 'abraham sarah isaac',
    'Twenty-five years separate Abram’s departure from Haran at 75 and Isaac’s birth at 100. Genesis fills those years with journeys, promises, and a growing household.',
    patriarchs, 'genesis isaac-and-ishmael abraham-and-muhammad jacob', [
      ['Age 75', 'From Haran to Canaan', 'Abram travels with Sarai and Lot. A famine soon takes the family south to Egypt.', 'Genesis 12', 'call-abram'],
      ['In Canaan', 'The stars', 'Still childless, Abram asks who will inherit his household. God directs him to count the stars.', 'Genesis 15'],
      ['86', 'Ishmael', 'Hagar bears Abram his first son after an encounter with an angel in the wilderness.', 'Genesis 16', 'ishmael'],
      ['99', 'New names', 'Abram and Sarai become Abraham and Sarah. Circumcision marks the covenant.', 'Genesis 17', 'covenant'],
      ['100', 'Isaac', 'Sarah gives birth. The boy’s name recalls laughter.', 'Genesis 21:1–7', 'isaac'],
      ['Later', 'Moriah', 'Abraham takes Isaac up the mountain and offers a ram in his place. Isaac’s age is not given.', 'Genesis 22', 'isaac-offered'],
      ['175', 'Machpelah', 'Isaac and Ishmael bury their father beside Sarah in the field he purchased.', 'Genesis 25:7–10']
    ]);
  timeline('jacob', 'Life of Jacob Timeline', 'jacob rachel-leah to-egypt',
    'Two encounters with God bracket Jacob’s long absence from Canaan. He leaves alone with a stone for a pillow and returns with a family large enough to divide into two camps.',
    patriarchs, 'genesis abraham joseph', [
      ['Birth', 'Twins', 'Jacob emerges holding Esau’s heel. Their rivalry grows into a dispute over birthright and blessing.', 'Genesis 25:19–34'],
      ['Flight', 'Bethel', 'Fleeing Esau, Jacob dreams of a stairway and receives a promise of return.', 'Genesis 28'],
      ['20 years', 'With Laban', 'Jacob counts fourteen years of service for Leah and Rachel and six for the flocks.', 'Genesis 31:38–42', 'rachel-leah'],
      ['Return', 'The Jabbok', 'After wrestling through the night Jacob receives the name Israel. Esau embraces him the next day.', 'Genesis 32–33', 'jacob'],
      ['Age 130', 'Egypt', 'Famine brings the whole household to Joseph. Jacob describes his years as a pilgrimage before Pharaoh.', 'Genesis 47:7–12', 'to-egypt'],
      ['147', 'Burial in Canaan', 'After seventeen years in Egypt, Jacob dies and his sons carry him back to Machpelah.', 'Genesis 47:28–31'],
    ]);
  timeline('joseph', 'Life of Joseph Timeline', 'joseph jacob to-egypt',
    'Joseph is seventeen when the story opens and thirty when he enters Pharaoh’s service. The harvest and famine years help place his reunion with his brothers.',
    patriarchs + ' Genesis does not divide the thirteen years precisely between slavery and prison.', 'genesis jacob exodus', [
      ['Age 17', 'Dreams at home', 'His brothers resent his dreams of receiving their homage. They sell him and send his stained robe home.', 'Genesis 37', 'joseph'],
      ['In Egypt', 'Household and prison', 'Joseph manages Potiphar’s property, then takes charge of fellow prisoners after a false accusation.', 'Genesis 39'],
      ['Two more years', 'A forgotten request', 'The cupbearer goes free but remembers Joseph only when Pharaoh needs an interpreter.', 'Genesis 40:20–41:13'],
      ['30', 'Pharaoh’s court', 'Joseph oversees grain storage through seven abundant harvests.', 'Genesis 41:46–57'],
      ['About 39', 'A reunion', 'After seven good years and two years of famine, Joseph reveals his identity and invites the family to Egypt.', 'Genesis 45:1–13', 'to-egypt'],
      ['110', 'A request for burial', 'Joseph asks that his bones go with his descendants. Exodus 13:19 records Moses taking them.', 'Genesis 50:22–26']
    ]);
  timeline('moses', 'Life of Moses Timeline', 'moses exodus sinai',
    'Stephen’s speech in Acts divides Moses’ 120 years into three stretches of forty: Egypt, Midian, and the wilderness. Exodus itself tells the first eighty years in just a few chapters.',
    exodus, 'exodus wilderness joshua', [
      ['Infancy', 'The Nile', 'Pharaoh’s daughter draws Moses from a basket. His sister arranges for their mother to nurse him.', 'Exodus 2:1–10', 'miriam'],
      ['Age 40', 'Flight to Midian', 'Moses intervenes when an Egyptian beats a Hebrew. Stephen supplies the age missing from Exodus 2.', 'Acts 7:23–29'],
      ['40 years later', 'The burning bush', 'While tending sheep Moses hears a call to return to Egypt.', 'Acts 7:30–35', 'moses'],
      ['80', 'Before Pharaoh', 'Aaron is eighty-three when the brothers demand that Pharaoh let Israel go.', 'Exodus 7:1–7', 'aaron'],
      ['First year out', 'Sinai', 'Moses moves between the mountain and the camp as the covenant is made.', 'Exodus 19–24', 'sinai'],
      ['Wilderness', 'Meribah', 'Moses strikes the rock. He learns he will not bring the people into the land.', 'Numbers 20:1–13'],
      ['120', 'Mount Nebo', 'Moses sees the land from Moab. Joshua takes up leadership.', 'Deuteronomy 34', 'joshua']
    ]);
  timeline('exodus', 'Exodus Timeline', 'plagues exodus sinai',
    'Trace the journey from forced labor to the tabernacle. The book ends with the cloud over the sanctuary, long before the crossing of the Jordan.',
    exodus, 'moses wilderness joshua', [
      ['Egypt', 'Labor and resistance', 'A new king fears Israel’s numbers. Two midwives refuse his command to kill newborn sons.', 'Exodus 1'],
      ['Midian', 'The call', 'Moses is sent back to Pharaoh with Aaron as spokesman.', 'Exodus 3–4', 'moses'],
      ['Before departure', 'The plagues', 'The sequence runs from the Nile turning to blood to the death of the firstborn.', 'Exodus 7–12', 'plagues'],
      ['Month 1', 'Passover', 'Families mark their doors, eat in haste, and set out from Rameses.', 'Exodus 12', 'exodus'],
      ['At the sea', 'Escape', 'Pharaoh pursues the travelers. After the crossing Moses and Miriam lead songs of deliverance.', 'Exodus 14–15'],
      ['Month 2', 'Bread in the wilderness', 'Daily manna and a double portion before the Sabbath give shape to the week.', 'Exodus 16'],
      ['Month 3', 'At Sinai', 'Israel camps at the mountain and receives the commandments.', 'Exodus 19–20', 'sinai'],
      ['Year 2 · day 1', 'The tabernacle', 'The tent goes up almost a year after departure. The cloud now guides the camp.', 'Exodus 40:17–38']
    ]);
  timeline('wilderness', 'Israel’s 40 Years in the Wilderness: Timeline', 'wilderness sinai joshua',
    'Numbers spends many chapters on the second year and relatively few on the decades that follow. Two censuses mark the change of generation.',
    exodus + ' Numbers 33 lists stops without giving the length of every stay.', 'exodus moses joshua', [
      ['Year 1', 'Camp at Sinai', 'The people arrive in the third month and remain through the end of the year.', 'Exodus 19:1–2', 'sinai'],
      ['Year 2', 'Counting the camp', 'Moses counts the men available for service. The cloud lifts later that month.', 'Numbers 1:1–4'],
      ['40 days', 'Scouting Canaan', 'The scouts return with fruit and divided advice. Only Joshua and Caleb urge trust among the twelve.', 'Numbers 13–14', 'caleb'],
      ['38 years', 'A generation passes', 'Deuteronomy measures this stretch from Kadesh-barnea to the crossing of the Zered.', 'Deuteronomy 2:14', 'wilderness'],
      ['Year 40', 'Mount Hor', 'The itinerary dates Aaron’s death to the first day of month five.', 'Numbers 33:38–39', 'aaron'],
      ['Moab', 'A second census', 'Joshua and Caleb remain from the first count. Land shares will reflect the new numbers.', 'Numbers 26:52–65']
    ]);
  timeline('joshua', 'Joshua and the Promised Land Timeline', 'joshua jericho conquest',
    'Joshua first appears as Moses’ assistant. His own book moves from crossing the Jordan to distributing land that still includes unconquered towns.',
    exodus + ' Joshua 13 and Judges 1 describe continuing settlement. Archaeologists debate how the campaigns relate to individual sites.', 'moses wilderness judges', [
      ['Before Canaan', 'A scout', 'Joshua and Caleb disagree with the majority report about the land.', 'Numbers 14:6–10'],
      ['After Moses', 'New leadership', 'Joshua sends officers through the camp with instructions to prepare food.', 'Joshua 1', 'joshua'],
      ['Month 1 · day 10', 'Gilgal', 'The people cross the Jordan and set up twelve stones to prompt questions from their children.', 'Joshua 4:19–24'],
      ['After Passover', 'Jericho and Ai', 'The victory at Jericho gives way to a surprising defeat at Ai before the second attempt.', 'Joshua 6–8', 'jericho'],
      ['Later', 'Allotments', 'Caleb, now 85, asks for the hill country he saw as a scout forty-five years earlier.', 'Joshua 14:6–15', 'caleb'],
      ['Age 110', 'Shechem', 'Joshua renews the covenant before his death. Joseph’s bones are buried at Shechem.', 'Joshua 24']
    ]);
  timeline('judges', 'Period of the Judges Timeline', 'judges deborah samson samuel',
    'The judges answer local crises, from the hills of Ephraim to the Philistine border. The story gradually shifts from deliverance to conflict within Israel.',
    'This follows literary order. Judges may have served in overlapping regions; adding every period of oppression and rest does not yield a secure calendar.', 'joshua samuel david', [
      ['Opening', 'A recurring pattern', 'A generation forgets, enemies prevail, and God raises a deliverer.', 'Judges 2:10–23', 'judges'],
      ['Moab', 'Ehud', 'A Benjaminite delivers tribute to Eglon and rallies the hill country.', 'Judges 3:12–30', 'ehud'],
      ['North', 'Deborah and Barak', 'A prose account and a victory song tell the same battle from different angles.', 'Judges 4–5', 'deborah'],
      ['Midian', 'Gideon', 'Gideon refuses a dynasty, yet his son Abimelech seeks kingship at Shechem.', 'Judges 8–9', 'gideon'],
      ['Gilead', 'Jephthah', 'The elders recall an outcast to lead them against Ammon. Victory gives way to a family tragedy.', 'Judges 11', 'jephthah'],
      ['Philistia', 'Samson', 'Samson’s twenty years take place within the period of Philistine power.', 'Judges 15:20', 'samson'],
      ['Transition', 'Samuel', 'Samuel travels a circuit as judge before the elders ask for a king.', '1 Samuel 7–8', 'samuel']
    ]);
  timeline('samuel', 'Life of Samuel Timeline', 'samuel eli saul-anointed',
    'Samuel grows up at a sanctuary, travels as a judge, and anoints two kings. The second anointing takes place while the first king still rules.',
    'The text gives no age for the boy hearing the call or for Samuel at his death. First Samuel continues past his burial.', 'judges david united-kingdom', [
      ['Shiloh', 'Hannah’s vow', 'After weaning Samuel, Hannah brings him to Eli and returns each year with a robe.', '1 Samuel 1–2', 'hannah'],
      ['Childhood', 'A voice at night', 'Eli helps Samuel recognize the call, then asks him to repeat a difficult message.', '1 Samuel 3', 'eli'],
      'ark-taken',
      ['Mizpah', 'A judge on circuit', 'Samuel gathers the people and travels annually between Bethel, Gilgal, and Mizpah.', '1 Samuel 7', 'samuel'],
      'saul-anointed',
      ['Bethlehem', 'A second king', 'After the break with Saul, Samuel visits Jesse’s family and anoints the youngest son.', '1 Samuel 16'],
      ['Ramah', 'Burial', 'Israel gathers to mourn Samuel while David is still a fugitive.', '1 Samuel 25:1']
    ]);
  const kings = 'Early reigns are approximate. Kings sometimes counts parts of years as whole years, and father and son could rule together. Dates for Saul, David, and Solomon refer to their reigns, not their lifespans.';
  timeline('united-kingdom', 'Saul, David, and Solomon Timeline', 'saul david solomon division',
    'Three kings, three centers of power: Saul leads from Benjamin, David moves from Hebron to Jerusalem and Solomon builds a permanent sanctuary there.',
    kings, 'samuel david solomon divided-kingdom', [
      'saul-anointed',
      ['Under Saul', 'Two anointed men', 'Samuel privately anoints David while Saul still holds the throne.', '1 Samuel 16:1–13', 'saul'],
      ['c. 1010 BC', 'Judah chooses David', 'After Saul dies, David rules at Hebron while Ish-bosheth leads the rival house.', '2 Samuel 2', 'david'],
      'jerusalem-taken', 'davidic-covenant',
      ['c. 970 BC', 'A contested succession', 'Bathsheba and Nathan intervene when Adonijah claims the throne. Solomon is acclaimed at Gihon.', '1 Kings 1', 'solomon'],
      'first-temple', 'division'
    ]);
  timeline('david', 'Life of David Timeline', 'david david-goliath jerusalem-taken davidic-covenant',
    'David is anointed three times: by Samuel, by Judah, and finally by the elders of all Israel. Those scenes separate a long wait from a forty-year reign.',
    kings + ' Scripture gives no precise age for David’s encounter with Goliath.', 'samuel united-kingdom solomon jerusalem', [
      ['Bethlehem', 'Samuel’s choice', 'The youngest son of Jesse comes in from the flock for the first anointing.', '1 Samuel 16:1–13'],
      'david-goliath',
      ['In hiding', 'A fugitive', 'Jonathan warns David of Saul’s intentions. David later spares Saul in a cave.', '1 Samuel 24', 'jonathan'],
      ['Age 30', 'King in Hebron', 'Judah anoints David. He will spend seven and a half years ruling there.', '2 Samuel 2:1–4', 'david'],
      ['After Hebron', 'King over Israel', 'The elders anoint David. He captures Jerusalem and brings the ark into the city.', '2 Samuel 5–6', 'jerusalem-taken'],
      'davidic-covenant',
      ['Later reign', 'Nathan confronts David', 'After David takes Bathsheba and arranges Uriah’s death, Nathan tells him a story about a stolen lamb.', '2 Samuel 11–12', 'nathan'],
      ['Rebellion', 'Jerusalem abandoned', 'Absalom wins support and David flees his capital. The king returns mourning his son.', '2 Samuel 15–19'],
      ['Old age', 'Solomon’s accession', 'David orders Solomon’s anointing before his own death.', '1 Kings 1–2', 'solomon']
    ]);
  timeline('solomon', 'King Solomon Timeline', 'solomon first-temple division',
    'The temple took seven years and the palace thirteen. Those two projects occupy half of the forty years Kings assigns to Solomon.',
    kings + ' Kings groups some accounts by theme. The visit of the queen of Sheba has no regnal year.', 'david temple divided-kingdom', [
      ['Accession', 'A public procession', 'The royal mule and the trumpet signal David’s choice to those celebrating Adonijah.', '1 Kings 1:32–49', 'solomon'],
      ['Early reign', 'A listening heart', 'At Gibeon Solomon asks for discernment. A dispute between two mothers immediately tests it.', '1 Kings 3'],
      'first-temple',
      ['13 years', 'The palace complex', 'The royal residence includes a hall where the king hears cases.', '1 Kings 7:1–12'],
      ['At court', 'Visitors and wealth', 'The queen of Sheba tests Solomon with hard questions and notes the order of his household.', '1 Kings 10'],
      ['Old age', 'A kingdom promised away', 'Kings links Solomon’s other shrines with Ahijah’s promise of ten tribes to Jeroboam.', '1 Kings 11'],
      'division'
    ]);
  timeline('israel', 'History of Israel Timeline', 'jacob northern southern state-israel',
    'Israel can mean a person, a people, a northern kingdom, or a modern state. Follow the changes in the name from Genesis through the twentieth century.',
    'The Merneptah inscription names a people, not a king. Biblical genealogies, political borders, and modern citizenship answer different questions. The gaps here do not imply the absence of Jewish communities.', 'old-testament divided-kingdom jerusalem judaism', [
      ['Genesis', 'Jacob receives a name', 'The name Israel passes from Jacob to the families descended from him.', 'Genesis 35:9–12', 'jacob'],
      ['c. 1208 BC', 'An Egyptian inscription', 'A victory inscription of Pharaoh Merneptah places a people called Israel in Canaan.', null, 'merneptah'],
      'united', 'division', 'samaria-falls', 'jerusalem-falls',
      ['Persian rule', 'Yehud', 'Jerusalem becomes the center of a smaller Persian province. Nehemiah serves as governor.', 'Nehemiah 5:14', 'yehud'],
      'hasmonean', 'pompey', 'temple-destroyed', 'bar-kokhba',
      ['Late 1800s', 'Political Zionism', 'A movement for a Jewish national home develops amid European nationalism and antisemitism.', null, 'zionism'],
      ['1948', 'State of Israel', 'Israel declares independence as the British Mandate ends. War accompanies statehood and the mass displacement of Palestinians known as the Nakba.', null, 'state-israel']
    ]);
  timeline('divided-kingdom', 'Divided Kingdom Timeline: Israel and Judah', 'division northern southern samaria-falls jerusalem-falls',
    'Jeroboam leads the north and Rehoboam keeps Jerusalem. For about two centuries Kings dates the reigns of each kingdom against the other.',
    kings + ' Samaria fell in 722 or 721 BC. Jerusalem’s destruction is dated to 587 or 586 BC depending on how Babylonian regnal years are counted.', 'united-kingdom elijah assyrian-captivity babylonian-captivity', [
      'division',
      ['9th century BC', 'North · a new capital', 'Omri buys a hill from Shemer. Samaria becomes both a city name and a way of referring to the kingdom.', '1 Kings 16:23–28', 'omri'],
      'carmel',
      ['c. 841 BC', 'Both · a change of dynasty', 'Jehu kills both kings. In Jerusalem Athaliah seizes power while the child Joash is hidden.', '2 Kings 9–11', 'jehu'],
      'samaria-falls', 'hezekiah-siege', 'josiah-reform', 'jerusalem-falls'
    ]);
  timeline('elijah', 'Elijah and Elisha Timeline', 'elijah carmel elisha jehu',
    'A cloak links two prophetic careers. Elijah throws it over a farmer in a field; Elisha picks it up again at the Jordan when his teacher is gone.',
    'The kings Ahab, Ahaziah, and Joram place much of the story in the ninth century BC. The miracle accounts are not all dated or necessarily in chronological order.', 'divided-kingdom assyrian-captivity', [
      ['Ahab', 'Drought', 'Elijah announces the failure of rain. A widow in Zarephath shares her last provisions with him.', '1 Kings 17', 'elijah'],
      'carmel',
      ['After Carmel', 'Horeb and a field', 'Elijah flees south, receives new instructions and calls Elisha away from his plow.', '1 Kings 19'],
      ['Ahaziah', 'A royal inquiry', 'The injured king sends to Ekron for an answer. Elijah intercepts the messengers.', '2 Kings 1'],
      ['Jordan', 'The cloak falls', 'Elisha crosses back alone. The company of prophets recognizes his new authority.', '2 Kings 2', 'elisha'],
      ['Later', 'A messenger to Jehu', 'Elisha sends a young prophet to anoint Jehu, carrying forward a commission given at Horeb.', '2 Kings 9:1–13', 'jehu']
    ]);
  timeline('assyrian-captivity', 'Assyrian Captivity Timeline', 'tiglath samaria-falls samaria-resettled hezekiah-siege',
    'Assyria began deporting people from northern Israel before Samaria fell. Jerusalem survived the next major invasion, which is why Judah still has kings after Israel disappears from the royal lists.',
    'Kings describes the siege under Shalmaneser V; Sargon II also claims the capture. The transition between reigns makes attribution difficult. Deportations did not empty the entire region.', 'divided-kingdom babylonian-captivity israel', [
      ['c. 738 BC', 'Tribute', 'Menahem pays Pul, the Assyrian ruler also known as Tiglath-pileser III, to secure his position.', '2 Kings 15:19–20', 'tiglath'],
      ['c. 732 BC', 'Northern territories lost', 'The account names Galilee and Gilead among the places affected by deportation.', '2 Kings 15:29'],
      ['Hoshea', 'A failed gamble', 'The last northern king seeks Egyptian support and stops paying tribute.', '2 Kings 17:1–5', 'hoshea'],
      'samaria-falls',
      ['After the fall', 'New arrivals', 'Kings describes Assyria resettling people from other conquered cities in the towns of Samaria.', '2 Kings 17:24–41', 'samaria-resettled'],
      'hezekiah-siege',
      ['612 BC', 'Nineveh falls', 'A Babylonian and Median coalition takes the Assyrian capital. The northern monarchy does not return.', 'Nahum 3', 'nineveh-falls']
    ]);
  timeline('babylonian-captivity', 'Babylonian Captivity Timeline', 'deport-597 jerusalem-falls exile cyrus-decree',
    'The exile began in waves. Ezekiel counts from a king’s deportation in 597 BC, while the loss of Jerusalem and its temple came about eleven years later.',
    'Jeremiah 25:11–12 speaks of seventy years of service to Babylon. The interval between temples is also about seventy years (586–516 BC). Neither calculation means every deportee spent seventy years abroad.', 'assyrian-captivity jeremiah daniel return-from-exile', [
      ['605 BC', 'Babylon defeats Egypt', 'Carchemish shifts power toward Nebuchadnezzar. Some chronologies place Daniel’s removal here; evidence for a deportation this year is debated.', 'Jeremiah 46:2', 'carchemish'],
      'deport-597',
      ['c. 593 BC', 'By the Chebar', 'Ezekiel dates his opening vision to the fifth year of Jehoiachin’s exile.', 'Ezekiel 1:1–3', 'ezekiel'],
      'jerusalem-falls',
      ['c. 562/561 BC', 'A king released', 'Jehoiachin leaves prison and eats at the Babylonian king’s table. Kings ends here, before a return.', '2 Kings 25:27–30', 'jehoiachin'],
      ['539 BC', 'Persia takes Babylon', 'Cyrus brings Babylon under Persian rule. The change of empire makes a return possible.', null, 'cyrus'],
      'cyrus-decree', 'second-temple'
    ]);
  timeline('jeremiah', 'Jeremiah Timeline', 'jeremiah josiah-reform deport-597 jerusalem-falls',
    'Read Jeremiah against Judah’s last kings. The book moves back and forth in time: a scroll burned in chapter 36 comes years before the land purchase in chapter 32.',
    'Jeremiah dates several messages by regnal year. The siege and destruction can shift by a year across chronologies. The book does not date Jeremiah’s death.', 'divided-kingdom babylonian-captivity', [
      ['c. 627 BC', 'Josiah’s thirteenth year', 'Jeremiah objects that he is too young to speak when called as prophet.', 'Jeremiah 1', 'jeremiah'],
      'josiah-reform',
      ['605–604 BC', 'Jehoiakim burns the scroll', 'Baruch writes down years of messages. When the king destroys the scroll, Jeremiah dictates another.', 'Jeremiah 36', 'jehoiakim'],
      ['After 597 BC', 'A letter to exiles', 'Jeremiah tells the displaced families to plant gardens and seek the welfare of their new city.', 'Jeremiah 29', 'deport-597'],
      ['During the siege', 'A field at Anathoth', 'The prophet buys land and seals the deed as a sign that ordinary transactions will return.', 'Jeremiah 32'],
      'jerusalem-falls',
      ['After the fall', 'Egypt', 'After the governor’s assassination, a group takes Jeremiah and Baruch to Egypt against the prophet’s advice.', 'Jeremiah 43']
    ]);
  timeline('daniel', 'Book of Daniel Timeline', 'daniel nebuchadnezzar belshazzar cyrus',
    'Put Daniel’s visions beside the court stories and chapters 7 and 8 move before the writing on the wall. The book supplies the order through the names and years of rulers.',
    'These are narrative settings. The identity of Darius the Mede is unresolved. Traditional readings date the book to Daniel’s lifetime; many scholars place its final form during the crisis under Antiochus IV in the 160s BC.', 'babylonian-captivity silent-years', [
      ['Nebuchadnezzar', 'Training in Babylon', 'Daniel and three companions enter royal service with new names.', 'Daniel 1', 'daniel'],
      ['Second year', 'A royal dream', 'A statue made of different metals provides the first sequence of kingdoms.', 'Daniel 2', 'nebuchadnezzar'],
      ['Belshazzar · 1', 'Four beasts', 'This time Daniel dreams and needs someone to explain the vision to him.', 'Daniel 7', 'belshazzar'],
      ['Belshazzar · 3', 'Ram and goat', 'The interpretation identifies Media and Persia, then Greece.', 'Daniel 8:15–22'],
      ['Fall of Babylon', 'A feast interrupted', 'Daniel reads the writing at Belshazzar’s banquet. The narrative moves to Darius the Mede.', 'Daniel 5'],
      ['Darius', 'Prayer in exile', 'The story of the lions’ den and the prayer about Jeremiah’s seventy years share this ruler’s name.', 'Daniel 9:1–3'],
      ['Cyrus · 3', 'By the Tigris', 'The final extended vision opens in the Persian period.', 'Daniel 10:1–4', 'cyrus']
    ]);
  timeline('return-from-exile', 'Return from Exile Timeline', 'cyrus-decree second-temple ezra-return walls',
    'Altar, temple, walls: the work of rebuilding Jerusalem stretched across generations. Ezra and Nehemiah arrived long after worship had resumed.',
    'This follows the usual identification of Ezra’s Artaxerxes as Artaxerxes I. If the reference is to Artaxerxes II, Ezra’s journey belongs around 398 BC, after Nehemiah.', 'babylonian-captivity jerusalem temple silent-years', [
      'cyrus-decree',
      ['Early return', 'An altar in the open', 'The community observes the festival of booths before laying the new foundation.', 'Ezra 3:1–6', 'zerubbabel'],
      ['520 BC', 'Work resumes', 'Haggai contrasts finished private houses with an unfinished sanctuary.', 'Haggai 1', 'haggai'],
      'second-temple', 'ezra-return', 'walls',
      ['Seventh month', 'A public reading', 'Ezra reads from a wooden platform at the Water Gate. Levites help the assembly understand.', 'Nehemiah 8']
    ]);
  timeline('jerusalem', 'Jerusalem History Timeline', 'jerusalem-taken jerusalem-falls temple-destroyed jerusalem-637 six-day-war',
    'Jerusalem served as a royal capital, a provincial center, and a destination for pilgrims. Its rulers and the buildings on its sacred hill changed on different schedules.',
    'The date of David’s capture is approximate. Modern control and internationally recognized sovereignty are distinct questions; the city’s final status remains contested.', 'israel temple silent-years abrahamic-faiths', [
      'jerusalem-taken', 'first-temple', 'hezekiah-siege', 'jerusalem-falls', 'second-temple', 'walls', 'pompey', 'herod-temple', 'temple-destroyed',
      ['4th century AD', 'Christian pilgrimage', 'Constantine sponsors the church of the Holy Sepulchre at the traditional site of Jesus’ burial.', null, 'constantine'],
      ['AD 637 or 638', 'A change of rulers', 'Jerusalem passes from Byzantine to Muslim rule during the caliphate of Umar.', null, 'jerusalem-637'],
      'dome', 'crusader-kingdom',
      ['1187', 'Saladin recaptures Jerusalem', 'The Latin kingdom continues on the coast after losing its capital.', null, 'saladin'],
      ['1517–1917', 'Ottoman rule', 'Suleiman commissions much of the wall that still surrounds the Old City.', null, 'ottoman'],
      ['1948–49', 'A divided city', 'After the British withdrawal and war, Israel holds the west and Jordan the east, including the Old City.', null, 'british-mandate'],
      ['1967', 'East Jerusalem', 'Israel takes East Jerusalem from Jordan during the Six-Day War and extends its administration there.', null, 'six-day-war']
    ]);
  timeline('temple', 'Jerusalem Temple Timeline', 'first-temple second-temple herod-temple temple-destroyed',
    'Why do historians speak of two temples when Solomon, Zerubbabel, and Herod all built one? Herod’s reconstruction continued the life of the Second Temple.',
    'The dates 587/586 BC and 516/515 BC reflect calendar differences. Dedication, completion, and the end of work on surrounding courts can refer to different years.', 'solomon return-from-exile jerusalem', [
      'first-temple', 'josiah-reform', 'jerusalem-falls', 'second-temple', 'desecration', 'hanukkah', 'herod-temple',
      ['1st century AD', 'A temple still growing', 'In John, a discussion about raising the temple in three days draws a reply about forty-six years of work.', 'John 2:18–22'],
      'temple-destroyed'
    ]);
  timeline('silent-years', 'The 400 Silent Years Timeline', 'alexander hanukkah pompey herod',
    'Between Malachi and Matthew, Greek became a language of Jewish Scripture, a revolt gave rise to Hanukkah and Rome gained control of Judea.',
    '“Silent” describes a gap in a Protestant arrangement of Scripture. Jewish authors kept writing. Catholic and Orthodox Bibles include Maccabean histories, and many scholars date some biblical compositions to this period.', 'return-from-exile temple jesus bible-translation', [
      ['5th century BC', 'Persian Judah', 'Malachi addresses priests serving in a rebuilt temple. Its exact date is unknown.', 'Malachi 1', 'ot-closes'],
      ['332 BC', 'Alexander’s campaigns', 'The southern Levant passes from Persian to Macedonian power. Successors later compete over the region.', null, 'alexander'],
      ['3rd century BC', 'Scripture in Greek', 'Jewish translators in Egypt begin with the Torah. Other books follow over generations.', null, 'septuagint'],
      'desecration', 'hanukkah', 'hasmonean', 'pompey', 'herod-temple', 'nativity'
    ]);
  timeline('jesus', 'Life of Jesus Timeline', 'jesus nativity baptism crucifixion ascension',
    'The Gospels give only a few glimpses of Jesus before his baptism. Their pace slows so much near the end that several chapters cover a single night.',
    gospel + ' Matthew places the birth under Herod, usually thought to have died in 4 BC. Reconciling this with Luke’s census is difficult.', 'nativity ministry-of-jesus holy-week resurrection miracles-of-jesus parables-of-jesus', [
      'nativity',
      ['Age 12', 'A Passover visit', 'Mary and Joseph find Jesus among the teachers in the temple. Luke then returns the family to Nazareth.', 'Luke 2:41–52'],
      'baptism',
      ['40 days', 'The wilderness', 'Luke places the temptations between the baptism and the return to Galilee.', 'Luke 4:1–14'],
      ['Galilee', 'Calling disciples', 'Fishermen leave their nets. Teaching and healing draw crowds from beyond Galilee.', 'Matthew 4:18–25', 'peter'],
      'transfiguration', 'lazarus', 'last-supper', 'crucifixion', 'ascension'
    ]);
  timeline('nativity', 'Birth of Jesus Timeline', 'nativity mary herod john-baptist',
    'Luke follows two expectant mothers and shepherds near Bethlehem. Matthew follows Joseph, visitors from the east, and a flight into Egypt.',
    'Matthew never puts the Magi at the manger. The order of the temple visit and the journey to Egypt is a reconstruction. Neither Gospel supplies December 25 or an unambiguous calendar year.', 'silent-years jesus', [
      ['Luke 1', 'Two announcements', 'Gabriel visits Mary in the sixth month of Elizabeth’s pregnancy with John.', 'Luke 1:26–38', 'mary'],
      ['Before Jesus', 'John is born', 'Zechariah writes the child’s name on a tablet and regains his speech.', 'Luke 1:57–80', 'john-baptist'],
      ['Bethlehem', 'A child in a manger', 'The shepherds use the manger as the sign by which to recognize the child.', 'Luke 2:1–20', 'nativity'],
      ['Day 8', 'Naming', 'At circumcision the family gives the child the name announced by the angel.', 'Luke 2:21'],
      ['Jerusalem', 'Simeon and Anna', 'Two elderly worshippers recognize the child when his parents bring him to the temple.', 'Luke 2:22–38'],
      ['Matthew 2', 'Magi and a warning', 'Visitors find the child in a house. A dream warns Joseph to take the family to Egypt.', 'Matthew 2:1–15', 'herod'],
      ['After Herod', 'Nazareth', 'Joseph avoids Judea under Archelaus and settles in Galilee.', 'Matthew 2:19–23', 'archelaus']
    ]);
  timeline('ministry-of-jesus', 'Public Ministry of Jesus Timeline', 'baptism jesus lazarus last-supper',
    'How long did Jesus teach? John names three Passovers. From the first to the last requires about two years, plus the time before the first festival.',
    'The unnamed feast of John 5:1 may lengthen the interval. A ministry of about three years is a reconstruction. This sequence stays within John rather than combining four itineraries.', 'jesus holy-week miracles-of-jesus parables-of-jesus', [
      ['Jordan', 'John’s testimony', 'The Baptist recalls the Spirit descending. Two of his disciples begin to follow Jesus.', 'John 1:29–42', 'john-baptist'],
      ['Cana', 'A wedding', 'John calls the turning of water into wine the beginning of the signs.', 'John 2:1–11'],
      ['Passover 1', 'Jerusalem', 'John places the clearing of the temple early. The other Gospels tell of a clearing in the final week.', 'John 2:13–22'],
      ['Samaria', 'A well', 'A conversation about water brings a town out to meet Jesus.', 'John 4:1–42'],
      ['Passover 2 near', 'Galilee', 'John dates the feeding of the crowd by the approaching festival.', 'John 6:1–15'],
      ['Autumn to winter', 'Two more feasts', 'The festival of booths in John 7 gives way to the feast of dedication in John 10.', 'John 10:22–30'],
      ['Bethany', 'Lazarus', 'The raising of Lazarus prompts a council meeting and a decision to seek Jesus’ death.', 'John 11', 'lazarus'],
      ['Passover 3 near', 'A final meal', 'Jesus washes feet and prepares the disciples for his departure.', 'John 13', 'last-supper']
    ]);
  timeline('holy-week', 'Holy Week Timeline: Palm Sunday to Easter', 'last-supper crucifixion jesus',
    'Read the last week day by day. Mark’s repeated trips between Bethany and Jerusalem help separate the first three days; the burial before Sabbath anchors the end.',
    'These are traditional weekday labels. Wednesday’s placement is especially uncertain. The first three Gospels describe the meal as Passover; John 18:28 appears to place the official Passover meal later.', 'jesus crucifixion resurrection', [
      ['Palm Sunday', 'Arrival', 'Jesus rides into Jerusalem, looks around the temple and returns to Bethany with the Twelve.', 'Mark 11:1–11'],
      ['Monday', 'The temple courts', 'On the next trip Jesus interrupts the buying and selling. The party leaves the city at evening.', 'Mark 11:12–19'],
      ['Tuesday', 'Questions and warnings', 'The group passes the withered fig tree. Debates in the temple lead into teaching on the Mount of Olives.', 'Mark 11:20–33'],
      ['Wednesday', 'A plot', 'Mark places the leaders’ plan, an anointing at Bethany and Judas’ offer together. John 12 places an anointing earlier.', 'Mark 14:1–11'],
      ['Maundy Thursday', 'Table and garden', 'After bread and wine, the group goes out to Gethsemane. Judas arrives with a crowd.', 'Mark 14:12–52', 'last-supper'],
      ['Good Friday', 'Death and burial', 'Pilate hands Jesus over. Joseph of Arimathea obtains the body before the Sabbath.', 'Mark 15', 'crucifixion'],
      ['Holy Saturday', 'Sabbath rest', 'Luke notes that the women rest after preparing spices.', 'Luke 23:54–56'],
      ['Easter Sunday', 'The empty tomb', 'At sunrise the visitors find the stone rolled away and hear that Jesus has risen.', 'Mark 16:1–8', 'mary-magdalene']
    ]);
  timeline('crucifixion', 'Crucifixion Timeline by Hour', 'pilate crucifixion',
    'Mark follows the day from dawn to burial with time checks at the third, sixth, and ninth hours. The final deadline is sunset.',
    'Ancient daylight hours varied with the season. These modern equivalents are approximate. John 19:14 still places Jesus before Pilate around the sixth hour; this chart follows Mark rather than forcing the two clocks together.', 'holy-week resurrection', [
      ['Dawn', 'Before Pilate', 'The council delivers Jesus to the Roman governor, who questions him about kingship.', 'Mark 15:1–5', 'pilate'],
      ['Morning', 'Outside the city', 'Simon of Cyrene carries the cross on the way to Golgotha.', 'Mark 15:16–23'],
      ['About 9 am', 'Third hour', 'Mark dates the crucifixion and reports the inscription identifying the charge.', 'Mark 15:24–27', 'crucifixion'],
      ['Noon', 'Sixth hour', 'Darkness begins and continues for three hours.', 'Mark 15:33'],
      ['About 3 pm', 'Ninth hour', 'Jesus cries out in words from Psalm 22. Mark then reports his death and the tearing of the temple curtain.', 'Mark 15:34–39'],
      ['Before Sabbath', 'A burial witnessed', 'Pilate checks with the centurion. Two women see where Joseph lays the body.', 'Mark 15:42–47']
    ]);
  timeline('resurrection', 'Resurrection to Pentecost Timeline', 'crucifixion ascension pentecost',
    'Luke describes forty days of appearances in Acts. Pentecost is the festival of the fiftieth day, which leaves a much shorter wait in Jerusalem after the ascension.',
    'The New Testament supplies several overlapping witness lists rather than one itinerary. The position of the Galilee appearances relative to individual Jerusalem meetings is uncertain.', 'holy-week acts peter', [
      ['First day', 'Mary at the tomb', 'John tells how Mary Magdalene recognizes Jesus when he calls her name.', 'John 20:1–18', 'mary-magdalene'],
      ['That afternoon', 'Emmaus', 'Two travelers recognize Jesus when he breaks bread and return to Jerusalem.', 'Luke 24:13–35'],
      ['Evening', 'Behind closed doors', 'Jesus shows the disciples his hands and side. Thomas is absent.', 'John 20:19–25'],
      ['A week later', 'Thomas', 'John counts eight days inclusively to the next meeting.', 'John 20:26–29'],
      ['Galilee', 'By the lake', 'After breakfast Jesus asks Peter three times about his love.', 'John 21', 'peter'],
      ['Forty days', 'Ascension', 'Acts looks back over the appearances before describing the departure.', 'Acts 1:1–12', 'ascension'],
      ['Pentecost', 'The crowd gathers', 'Pilgrims hear the disciples speaking in their own languages.', 'Acts 2', 'pentecost']
    ]);
  timeline('acts', 'Book of Acts Timeline', 'pentecost stephen council paul-rome',
    'Acts 1:8 doubles as an itinerary: Jerusalem, Judea and Samaria, then farther afield. By the last chapter Paul is teaching in Rome under guard.',
    acts, 'resurrection peter paul missionary-journeys early-church', [
      'ascension', 'pentecost', 'stephen',
      ['Acts 8', 'Samaria and the Gaza road', 'Philip preaches in a city and then explains Isaiah to an Ethiopian official traveling home.', 'Acts 8:4–40'],
      'conversion',
      ['Acts 10–11', 'Caesarea and Antioch', 'Peter enters a Roman officer’s home. In Antioch the disciples acquire the name Christians.', 'Acts 11', 'peter'],
      'journey-1', 'council', 'journey-2', 'journey-3',
      ['Acts 21–26', 'Under guard', 'An arrest at the temple leads to hearings before governors and a king. Paul appeals to Caesar.', 'Acts 25:1–12', 'agrippa2'],
      'paul-rome'
    ]);
  timeline('peter', 'Life of Peter Timeline', 'peter pentecost council',
    'Watch Peter move from a fishing boat to the center of the debate about Gentile believers. His testimony about one household becomes evidence before a council.',
    'The New Testament does not narrate Peter’s death. Early Christian tradition associates it with Rome under Nero. The timing of Paul’s confrontation with Peter in Galatians 2 is debated.', 'jesus resurrection acts paul', [
      ['Galilee', 'Simon leaves his nets', 'A large catch precedes the call to a different kind of fishing.', 'Luke 5:1–11', 'peter'],
      ['Caesarea Philippi', 'A confession', 'Peter identifies Jesus as Messiah, then resists his prediction of suffering.', 'Mark 8:27–33'],
      ['Jerusalem', 'Three denials', 'The questions of a servant girl and others expose the distance between Peter’s promise and his response.', 'Mark 14:66–72'],
      ['By the lake', 'A commission', 'Jesus asks Peter to feed his sheep and speaks about his old age.', 'John 21:15–19'],
      'pentecost',
      ['Caesarea', 'Cornelius', 'Peter sees Gentiles receive the Spirit and orders their baptism.', 'Acts 10'],
      ['Jerusalem', 'Testimony', 'Peter reminds the council that God made no distinction in giving the Spirit.', 'Acts 15:6–11', 'council']
    ]);
  timeline('paul', 'Life of Paul Timeline', 'paul conversion council paul-rome',
    'Paul’s own letters fill a gap in Acts: he went to Arabia before his first visit to Jerusalem as a believer. His Roman name Paul first appears much later in the story.',
    acts + ' Acts ends without recording his trial outcome. Death in Rome under Nero belongs to later tradition.', 'acts missionary-journeys pauls-letters peter', [
      ['Before Damascus', 'Saul the persecutor', 'The witnesses at Stephen’s death leave their garments with Saul. He later enters homes to arrest believers.', 'Acts 7:58–8:3', 'stephen'],
      'conversion',
      ['Three years', 'Arabia and Damascus', 'Paul recalls going to Arabia, returning to Damascus, and eventually spending fifteen days with Peter.', 'Galatians 1:15–20'],
      ['Antioch', 'Barnabas seeks Saul', 'The two teach together for a year before their wider travels.', 'Acts 11:25–26', 'barnabas'],
      ['c. AD 46–48', 'Cyprus', 'Luke introduces “Saul, who also is called Paul” during a visit to the proconsul. Both names belong to him.', 'Acts 13:6–12', 'journey-1'],
      'council', 'journey-2', 'journey-3',
      ['c. AD 57–59', 'Custody in Caesarea', 'Felix leaves Paul imprisoned after two years. Before Festus, Paul appeals to Caesar.', 'Acts 24:27–25:12'],
      'paul-rome'
    ]);
  timeline('missionary-journeys', 'Paul’s Missionary Journeys Timeline', 'journey-1 journey-2 journey-3 paul-rome',
    'Antioch in Syria sends out the travelers. Antioch in Pisidia is a stop on the first journey. Keeping those two cities apart makes the return routes easier to follow.',
    acts + ' The familiar three journeys are a way of dividing Acts. The voyage to Rome is sometimes counted as a fourth, but Paul travels as a prisoner.', 'paul acts pauls-letters spread-of-christianity', [
      ['c. AD 46–48', 'First · Cyprus and southern Asia Minor', 'Barnabas and Saul sail from Seleucia. From Derbe they retrace their steps through Lystra, Iconium, and Pisidian Antioch to appoint elders.', 'Acts 13–14', 'journey-1'],
      'council',
      ['c. AD 49–52', 'Second · crossing to Macedonia', 'Silas accompanies Paul. Timothy joins at Lystra. From Troas a sea crossing takes them toward Philippi.', 'Acts 15:36–16:40', 'journey-2'],
      ['18 months', 'Corinth', 'After Athens, Paul lives and works with Aquila and Priscilla before returning by way of Ephesus.', 'Acts 18:1–22', 'priscilla-aquila'],
      ['c. AD 53–57', 'Third · Ephesus', 'Daily teaching in the hall of Tyrannus makes Ephesus a base for the surrounding province.', 'Acts 19:1–10', 'journey-3'],
      ['Return leg', 'Miletus', 'After Macedonia and Greece, Paul summons the Ephesian elders to the coast rather than revisiting their city.', 'Acts 20'],
      ['c. AD 59–60', 'Bound for Rome', 'The voyage from Caesarea includes a change of ship at Myra and a winter on Malta.', 'Acts 27–28', 'paul-rome']
    ]);
  timeline('early-church', 'Early Church Timeline', 'pentecost ignatius irenaeus nicaea',
    'The earliest churches met in homes and exchanged letters. Three centuries later an emperor could summon bishops from across the empire to settle a dispute.',
    'The dates of the earliest Christian writers are approximate. Persecution varied by province and decade. Imperial toleration came before official preference for Nicene Christianity.', 'acts church-history christianity spread-of-christianity', [
      'pentecost', 'council',
      ['AD 50s', 'Churches in homes', 'Paul sends greetings to a congregation meeting in the house of Prisca and Aquila.', 'Romans 16:3–5', 'priscilla-aquila'],
      ['c. AD 110', 'Letters on the road', 'Ignatius writes to several churches on his journey to Rome, urging unity around their bishops.', null, 'ignatius'],
      ['c. AD 155', 'Sunday worship', 'Justin’s First Apology, chapter 67, describes readings, prayers, and a collection for those in need.', null, 'justin'],
      ['c. AD 180', 'Four Gospels', 'Irenaeus argues for a fourfold Gospel in Against Heresies 3.11.8.', null, 'irenaeus'],
      ['AD 303', 'Imperial persecution', 'Diocletian’s edicts target meeting places and books. Enforcement varies across the empire.'],
      'milan', 'nicaea'
    ]);
  timeline('church-history', 'Church History Timeline', 'pentecost nicaea schism luther pentecostal',
    'Follow Christian communities from Jerusalem to imperial councils, Asian missions, European reform, and a Los Angeles revival. Each stop marks a change in how Christians gathered or governed themselves.',
    'A council date tells us when bishops met. Reception could take centuries, and churches still differ over which councils they recognize. This is a selection across regions.', 'early-church christian-denominations reformation spread-of-christianity', [
      'pentecost', 'council', 'milan', 'nicaea', 'athanasius',
      ['AD 451', 'Chalcedon', 'The council speaks of Christ in two natures. Communities that reject its formula develop into the Oriental Orthodox churches.', null, 'chalcedon'],
      'nestorian-china', 'cyril-methodius',
      ['1054', 'A breach between sees', 'A clash of papal envoys and the patriarch of Constantinople becomes a landmark in a much longer estrangement.', null, 'schism'],
      'francis', 'luther', 'great-awakening', 'pentecostal', 'vatican2'
    ]);
  timeline('reformation', 'Protestant Reformation Timeline', 'hus gutenberg luther kjv',
    'A dispute about indulgences became a struggle over authority, worship, and political allegiance. The settlements that followed recognized some reformers and excluded others.',
    '1517 dates Luther’s circulation of the theses. The famous scene of nailing them to a church door is disputed. Different regions adopted reforms at different times.', 'bible-translation christian-denominations catholic-orthodox-protestant', [
      'hus', 'gutenberg', 'luther',
      ['1521', 'Worms', 'Luther refuses to retract his writings at the imperial assembly. In hiding he works on a German New Testament.', 'Romans 1:16–17'],
      ['1525', 'Zurich', 'A circle of reformers baptizes professing believers, rejecting the infant baptism accepted by other reformers.'],
      ['1534', 'England', 'The Act of Supremacy recognizes Henry VIII as head of the English church. Changes to worship unfold over later reigns.'],
      ['1536', 'Basel', 'Calvin publishes the first edition of the Institutes. He will revise and expand it for decades.'],
      ['1545–63', 'Trent', 'A Catholic council addresses reform of the clergy and defines disputed teachings on justification and sacraments.'],
      ['1555', 'Augsburg', 'The imperial peace recognizes Catholic and Lutheran rulers but leaves Reformed Christians outside the settlement.'],
      ['1648', 'Westphalia', 'The peace ending the Thirty Years’ War extends recognition to the Reformed confession within the empire.']
    ]);
  timeline('history-of-the-bible', 'History of the Bible Timeline', 'septuagint bk-paul athanasius gutenberg dead-sea-scrolls',
    'Writing, collecting, copying, and printing are different stages in the history of the Bible. A surviving manuscript may be centuries younger than the work it preserves.',
    'The composition of many books is disputed. These examples emphasize evidence for circulation. Jewish, Catholic, Orthodox, and Protestant collections differ in contents or arrangement.', 'old-testament new-testament bible-translation early-church', [
      ['Late 7th century BC', 'Reading a scroll', 'Kings describes a book of law found in the temple and read to Josiah. The account does not date the original writing.', '2 Kings 22', 'josiah-reform'],
      ['3rd century BC', 'Greek Torah', 'Translation in Egypt attests to the use of the five books beyond Judea.', null, 'septuagint'],
      ['c. 250 BC–AD 70', 'Judean Desert manuscripts', 'Copies of Isaiah and other books preserve both close agreements and differences with later Hebrew copies.', null, 'dead-sea-scrolls'],
      ['AD 50s', 'Letters exchanged', 'Paul addresses churches across a region rather than a single private reader.', 'Galatians 1:1–5', 'bk-paul'],
      ['4th century AD', 'Bound volumes', 'Codices Vaticanus and Sinaiticus bring large collections of Greek Scripture into single volumes.'],
      'athanasius', 'vulgate',
      ['c. AD 600–1000', 'The Masoretes', 'Jewish scribes record vowels, accents, and marginal notes to preserve how the Hebrew text is read and copied.', null, 'bk-masoretes'],
      'gutenberg', 'dead-sea-scrolls'
    ]);
  timeline('bible-translation', 'Bible Translation Timeline', 'septuagint vulgate wycliffe tyndale kjv',
    'Follow the change of source texts as well as languages. The first complete English Bibles drew on Latin; later translators went back to Hebrew and Greek.',
    '“Septuagint” can mean the earliest Greek Torah or the larger collection of Greek Jewish Scriptures. Likewise the Latin Vulgate includes work by translators other than Jerome.', 'history-of-the-bible reformation', [
      ['3rd century BC', 'Hebrew into Greek', 'The Torah is translated in Egypt. Acts later pictures a traveler reading Isaiah in a passage quoted in Greek.', 'Acts 8:26–35', 'septuagint'],
      ['2nd–3rd centuries AD', 'Syriac and Latin', 'Christian communities translate Gospel traditions into local languages. Old Latin copies precede Jerome.'],
      ['c. AD 382–405', 'Jerome’s revisions', 'Jerome revises Latin Gospels against Greek and translates much of the Old Testament from Hebrew.', null, 'vulgate'],
      'cyril-methodius', 'wycliffe',
      ['1526', 'Tyndale’s New Testament', 'Printed abroad and brought into England, this translation draws on Greek rather than relying on the Latin Bible.', null, 'tyndale'],
      ['1535', 'Coverdale Bible', 'Miles Coverdale uses Tyndale and other versions to complete the first printed English Bible.'],
      ['1611', 'King James Version', 'Teams of scholars revise earlier English work in light of Hebrew, Aramaic, and Greek texts.', null, 'kjv'],
      ['1809', 'Bengali Bible', 'William Carey and colleagues at Serampore complete a Bengali Bible after publishing the New Testament in 1801.', null, 'carey']
    ]);

  religion('world-religions', 'World Religions Timeline', 'vedic buddha jesus muhammad sikhism',
    'A hymn, a teacher, and a migration give three different kinds of dates for religious history. Compare milestones from South Asia, East Asia, and the Middle East with the biblical periods.',
    'This selection uses evidence for texts and communities rather than ranking religions by age. Oral traditions can long precede written records. Traditional dates for the Buddha and Mahavira differ by centuries across sources.', 'abrahamic-faiths hinduism buddhism jainism confucianism sikhism', [
      'vedic',
      ['1st millennium BC', 'Israel and Judah', 'Worship centered on Israel’s God develops through the monarchy, exile, and return. Kings describes reform around a book of law.', '2 Kings 22–23', 'josiah-reform'],
      ['6th–5th centuries BC', 'China and northern India', 'Confucius teaches in the late Zhou period. Around this broad period Jain and Buddhist communities emerge in the Ganges region.', null, 'confucius'],
      ['3rd century BC', 'Buddhist patronage', 'Ashoka’s inscriptions record royal support for Buddhist institutions alongside respect for other paths.', null, 'ashoka'],
      ['1st century AD', 'Christianity', 'A movement centered on Jesus spreads from Jewish communities to Gentile households.', 'Acts 11:19–26', 'pentecost'],
      ['7th century AD', 'Islam', 'Muhammad’s migration from Mecca to Medina becomes the starting point of the Islamic calendar.', null, 'hijra'],
      'sikhism', 'bahai'
    ]);
  religion('abrahamic-faiths', 'Abrahamic Faiths Timeline', 'abraham second-temple jesus muhammad',
    'Judaism, Christianity, and Islam all look to Abraham. Their communities developed in different historical settings and read the promises to Abraham in different ways.',
    '“Abrahamic” is a comparative label. Genesis gives no independently verifiable year for Abraham. The dates below place communities and readings of texts, not the beginnings of faith as understood by believers.', 'judaism christianity islam abraham-and-muhammad jesus-and-muhammad', [
      ['Genesis', 'A covenant', 'Genesis joins the promise of descendants with a land and the practice of circumcision.', 'Genesis 17', 'abraham'],
      ['6th–5th centuries BC', 'Jewish life after exile', 'A rebuilt temple and public readings of Torah help shape Jewish life in Persian Judah.', 'Nehemiah 8', 'second-temple'],
      ['AD 50s', 'Paul reads Genesis', 'In a debate about Gentile believers, Paul calls those who share Abraham’s faith his children.', 'Galatians 3:6–9', 'paul'],
      ['After AD 70', 'Different communities', 'Without the temple, Jewish teachers develop traditions of study and practice. Churches increasingly include non-Jews. Separation varies from place to place.', null, 'mishnah'],
      ['7th century AD', 'Ibrahim in the Qur’an', 'Qur’an 3:65–68 presents Abraham as devoted to one God before the Torah and Gospel, a model for Muhammad’s followers.', null, 'quran'],
      'dome'
    ]);
  religion('abraham-and-muhammad', 'Abraham and Muhammad Timeline', 'abraham ishmael muhammad hijra',
    'How many years separate Abraham and Muhammad? A traditional placement of Abraham around 2000 BC gives roughly 2,600 years to Muhammad’s preaching. The two dates do not carry equal historical weight.',
    'The estimate depends on a disputed biblical chronology. Islamic genealogical tradition connects Muhammad with Ishmael, but no continuous contemporary record bridges the generations.', 'abraham ishmael-and-islam abrahamic-faiths islam', [
      ['Genesis 12', 'A call to leave', 'Abram leaves Haran for Canaan. The promise extends beyond his own descendants to other families.', 'Genesis 12:1–9', 'call-abram'],
      ['Genesis 17', 'Two sons', 'Ishmael receives a blessing and Isaac is named as the child of the covenant with Sarah.', 'Genesis 17:15–22', 'ishmael'],
      ['1st century AD', 'An earlier debate', 'Paul cites the promise to Abraham in arguing for the inclusion of Gentiles, centuries before Islam.', 'Romans 4:9–17', 'paul'],
      ['c. AD 570', 'Mecca', 'Islamic biographies place Muhammad’s birth in the Quraysh tribe. The exact year is uncertain.', null, 'muhammad'],
      ['c. AD 610–632', 'Abraham in the recitations', 'Qur’an 2:125–129 depicts Abraham and Ishmael raising the foundations of the House, identified in Islam with the Kaaba.', null, 'quran'],
      ['AD 632', 'Pilgrimage', 'Muslim accounts of Muhammad’s farewell pilgrimage inform the rites through which pilgrims remember Abraham’s household.']
    ]);
  religion('ishmael-and-islam', 'Ishmael and Islam Timeline', 'ishmael abraham quran',
    'Genesis places Ishmael in the wilderness of Paran. The Qur’an connects Ismail with Abraham at the House. Later Muslim accounts tell how Hagar searched for water at Mecca.',
    'These are dates or positions of sources in a tradition. The Qur’an does not give a genealogy from Ishmael to Muhammad. Nor does Genesis identify all Arabs with one biblical ancestor.', 'isaac-and-ishmael abraham-and-muhammad islam', [
      ['Genesis 16', 'Hagar names an encounter', 'A messenger tells Hagar to call her son Ishmael because God has heard her affliction.', 'Genesis 16:7–16', 'ishmael'],
      ['Genesis 21', 'Water in the wilderness', 'God hears the boy and Hagar sees a well. Genesis names Beersheba and later Paran.', 'Genesis 21:14–21'],
      ['Genesis 25', 'Twelve leaders', 'The list of Ishmael’s sons includes Nebaioth and Kedar. It stops far short of the Islamic period.', 'Genesis 25:12–18'],
      ['7th century AD', 'A prophet and builder', 'Qur’an 19:54–55 calls Ismail a messenger and prophet. In 2:127 he joins Abraham in raising the foundations of the House.', null, 'quran'],
      ['9th century AD', 'A pilgrimage story in writing', 'Sahih al-Bukhari 3364 records an earlier tradition linking Hagar’s search between Safa and Marwa to the spring of Zamzam and the pilgrimage rite.']
    ]);
  religion('isaac-and-ishmael', 'Isaac and Ishmael Timeline', 'abraham isaac ishmael',
    'Ishmael is fourteen years older than Isaac by the ages given for Abraham. Genesis separates the brothers’ households and then brings them together at their father’s grave.',
    'Genesis 22 names Isaac in the binding story. Qur’an 37:100–113 does not name the son in the sacrifice passage. Early Muslim interpreters differed; many Muslims today identify him as Ishmael.', 'abraham ishmael-and-islam', [
      ['Abraham · 86', 'Hagar bears Ishmael', 'The starting age for the comparison appears at the end of the chapter.', 'Genesis 16:15–16', 'ishmael'],
      ['Abraham · 99', 'Ishmael at thirteen', 'Abraham and Ishmael are circumcised together. Sarah’s son is promised for the following year.', 'Genesis 17:18–27'],
      ['Abraham · 100', 'Sarah bears Isaac', 'Subtract 86 from 100 for the brothers’ age difference.', 'Genesis 21:1–7', 'isaac'],
      ['At weaning', 'Separate households', 'Hagar and Ishmael leave. The text promises a nation for Ishmael without giving Isaac’s age at weaning.', 'Genesis 21:8–21'],
      ['Abraham · 175', 'A shared burial', 'The brothers bury Abraham in the cave at Machpelah. Their calculated ages are 89 and 75.', 'Genesis 25:7–10', 'abraham']
    ]);
  religion('jesus-and-muhammad', 'Jesus and Muhammad Timeline', 'jesus crucifixion muhammad hijra',
    'About 580 years separate Jesus’ public ministry from the traditional start of Muhammad’s revelations. In the intervening centuries churches debated how to speak about Jesus’ identity.',
    'The crucifixion is usually placed in AD 30 or 33. Christians confess Jesus as the risen Son of God. Muslims honor Isa as Messiah and prophet while rejecting divine sonship; most Muslim readings of Qur’an 4:157 also deny his crucifixion.', 'jesus christianity islam abraham-and-muhammad', [
      ['c. 6–4 BC', 'Jesus’ birth', 'Matthew places the birth under Herod. The BC and AD numbering system was devised centuries later.', 'Matthew 2:1', 'nativity'],
      ['Late AD 20s', 'Galilee', 'Mark summarizes Jesus’ message as the arrival of God’s kingdom and a call to repent.', 'Mark 1:14–20', 'jesus'],
      ['AD 50s', 'Paul writes to Corinth', 'Paul recalls an earlier proclamation of Jesus’ death, burial, resurrection, and appearances.', '1 Corinthians 15:3–8', 'bk-paul'],
      'nicaea',
      ['c. AD 570', 'Muhammad’s birth', 'The traditional setting is Mecca in western Arabia. The year is approximate.', null, 'muhammad'],
      'quran', 'hijra',
      ['AD 691–692', 'An inscription in Jerusalem', 'The Dome of the Rock includes words about Jesus as Messiah and messenger alongside declarations about Muhammad.', null, 'dome']
    ]);
  religion('judaism', 'Origins of Judaism Timeline', 'sinai second-temple mishnah talmud',
    'Jewish tradition traces the covenant to Abraham and Sinai. Historians also ask how the religion of ancient Israel developed into Second Temple and rabbinic Judaism.',
    'There is no agreed founding year. “Israelite,” “Judean” and “Jewish” overlap without being interchangeable. The rabbis were one stream of Jewish life before their teachings became widely authoritative.', 'abrahamic-faiths israel temple', [
      ['Torah', 'Sinai', 'Israel answers a covenant invitation before receiving the commandments. The historical date of the Exodus is disputed.', 'Exodus 19–20', 'sinai'],
      'josiah-reform', 'jerusalem-falls', 'second-temple',
      ['Hellenistic era', 'Diaspora and translation', 'Greek-speaking Jewish communities read Scripture in translation. Synagogues develop alongside temple worship.', null, 'septuagint'],
      ['AD 70', 'A world without the sanctuary', 'Rome destroys the Jerusalem temple. Prayer, study, and observance in homes and communities continue without its sacrifices.', null, 'temple-destroyed'],
      'mishnah',
      ['5th–6th centuries', 'Two Talmuds', 'Discussions of the Mishnah take different forms in the Land of Israel and Babylonia. Editing of the Babylonian collection continues over generations.', null, 'talmud'],
      'maimonides'
    ]);
  religion('christianity', 'Origins of Christianity Timeline', 'jesus pentecost council nicaea',
    'Jesus and his first followers were Jews. Within a generation, communities from Antioch to Rome were asking how Gentiles could join the movement.',
    'Pentecost is a traditional birthday of the church. Becoming a distinct religion took longer and varied by region. Imperial sponsorship in the fourth century came hundreds of years after the earliest churches.', 'jesus acts early-church spread-of-christianity', [
      ['c. AD 30', 'Passover in Jerusalem', 'Jesus is crucified under Pilate. His followers proclaim that God raised him from the dead.', 'Acts 2:22–36', 'crucifixion'],
      'pentecost',
      ['AD 40s', 'A name in Antioch', 'Acts locates the first use of “Christians” in a city where Barnabas and Saul teach together.', 'Acts 11:19–26', 'barnabas'],
      'council',
      ['AD 50s', 'A shared meal', 'A letter to Corinth shows that communities far from Jerusalem remember Jesus through bread and a cup.', '1 Corinthians 11:17–26', 'bk-paul'],
      ['c. AD 112', 'A Roman observer', 'Pliny the Younger asks Trajan how to deal with Christians in Bithynia. His letter 10.96 reports hymns addressed to Christ.', null, 'trajan'],
      'milan', 'nicaea'
    ]);
  religion('islam', 'Origins of Islam Timeline', 'muhammad quran hijra rashidun',
    'Muslims understand Islam as submission to the God of Abraham. Historians trace the emergence of a community following Muhammad to seventh-century western Arabia.',
    'The Qur’an is not a year-by-year biography. Dates for Muhammad’s early life depend largely on later Muslim narratives. The Hijra is a firmer chronological anchor.', 'abraham-and-muhammad ishmael-and-islam jesus-and-muhammad spread-of-islam sunni-and-shia', [
      ['c. AD 570', 'Mecca', 'Traditional biographies place Muhammad’s birth among the Quraysh, associated with the sanctuary at Mecca.', null, 'muhammad'],
      'quran',
      ['Meccan preaching', 'One God and judgment', 'Short surahs call hearers to worship one God and care for the vulnerable. Compare Qur’an 107 and 112.'],
      'hijra',
      ['AD 630', 'Return to Mecca', 'Muslim accounts describe Muhammad entering the city and removing idols from the Kaaba.'],
      ['AD 632', 'Succession', 'Muhammad dies in Medina. Abu Bakr becomes the first caliph; authority after the Prophet remains a defining question.', null, 'rashidun'],
      ['Mid-7th century', 'A standard text', 'Muslim tradition credits Caliph Uthman with sending out standard copies of the Qur’an. Recitation remains central.']
    ]);
  religion('spread-of-islam', 'Spread of Islam Timeline', 'hijra rashidun umayyad abbasid mali',
    'Muslim rule reached Spain within a century of the Hijra. In many regions the growth of Muslim communities followed a slower course through commerce, family networks, and teaching.',
    'Political conquest does not date a population’s conversion. A royal pilgrimage or a gravestone can demonstrate a Muslim presence without telling us the beliefs of a whole region.', 'islam sunni-and-shia spread-of-christianity', [
      'hijra', 'rashidun',
      ['AD 711', 'Across Gibraltar', 'Forces from North Africa enter Iberia. Muslim, Christian, and Jewish communities live under changing rulers for centuries.', null, 'spain-711'],
      ['AD 762', 'Baghdad', 'The Abbasid capital becomes a meeting place for scholars working across Arabic, Persian, Syriac, and Greek traditions.', null, 'abbasid'],
      ['1297', 'Northern Sumatra', 'A dated tombstone for Sultan Malik al-Salih attests to Muslim government at Samudra-Pasai on an Indian Ocean trade route.'],
      ['1324–25', 'From Mali to Mecca', 'Mansa Musa’s pilgrimage through Cairo demonstrates the links between West African courts and the wider Muslim world.', null, 'mansa-musa']
    ]);
  religion('sunni-and-shia', 'Sunni and Shia Islam Timeline', 'rashidun karbala abbasid safavid',
    'The first question was who should lead after Muhammad. Ideas about the authority of the Prophet’s family, religious teachers, and legal traditions developed over generations.',
    'Sunni and Shia are broad later identities. Both traditions honor Ali. Shia branches also differ over the line of imams, so Twelver history represents only part of the story.', 'islam spread-of-islam', [
      ['AD 632', 'After Muhammad', 'Abu Bakr becomes caliph. Supporters of Ali, Muhammad’s cousin and son-in-law, understand his claim differently.', null, 'rashidun'],
      ['AD 656–661', 'Ali’s caliphate', 'Civil war divides the community. After Ali’s assassination, Muawiya consolidates power from Damascus.', null, 'umayyad'],
      ['AD 680', 'Karbala', 'Husayn, Ali’s son and Muhammad’s grandson, is killed with his companions. Shia mourning at Ashura recalls their deaths.', null, 'karbala'],
      ['9th century', 'Collections and teachers', 'Sunni scholars compile influential collections of hadith. Shia transmitters give particular weight to reports through the imams.'],
      ['From 874', 'The hidden imam', 'Twelver tradition dates the beginning of the twelfth imam’s concealment to the death of his father.'],
      ['1501', 'Safavid Iran', 'Shah Ismail proclaims Twelver Shiism the state religion. The wider population changes more gradually.', null, 'safavid']
    ]);
  religion('christian-denominations', 'Christian Denominations Timeline', 'chalcedon schism luther great-awakening pentecostal',
    'Some Christian families trace a division to a council, others to a confession of faith or a revival. The dates below mark points of recognition rather than birthdays for every congregation.',
    '“Denomination” fits some Protestant bodies better than older communions. Eastern Orthodox and Oriental Orthodox refer to different families. Pentecostal churches likewise have many independent roots.', 'church-history catholic-orthodox-protestant reformation', [
      ['451', 'Oriental Orthodox churches', 'Opposition to Chalcedon’s formula about Christ contributes to lasting separation in Egypt, Syria, and Armenia.', null, 'chalcedon'],
      ['1054', 'Catholic and Eastern Orthodox', 'A dispute between Rome and Constantinople marks the widening break between Latin West and Greek East.', null, 'schism'],
      ['1525', 'Anabaptists', 'Adult baptisms in Zurich mark the emergence of communities later including Mennonites.'],
      ['1530', 'Lutherans', 'The Augsburg Confession sets out the beliefs of reforming churches before the emperor.', null, 'luther'],
      ['1530s', 'Anglican and Reformed traditions', 'England breaks with papal authority. Separate movements centered in Swiss cities shape later Reformed and Presbyterian churches.'],
      ['1609', 'Baptists', 'An English exile congregation in Amsterdam adopts believers’ baptism. Other Baptist streams emerge independently.'],
      ['18th century', 'Methodists', 'Societies associated with John and Charles Wesley develop within Anglicanism before separate church structures emerge.', null, 'great-awakening'],
      'pentecostal'
    ]);
  religion('catholic-orthodox-protestant', 'Catholic, Orthodox, and Protestant Split Timeline', 'nicaea chalcedon schism luther vatican2',
    'There was no single three-way split. Rome and Constantinople grew apart over centuries. Protestant reformers later challenged authority within Western Christianity.',
    'The sanctions of 1054 targeted particular people, not every Christian in either communion. The removal of those sanctions in 1965 did not restore full communion.', 'christian-denominations reformation church-history', [
      'nicaea',
      ['451', 'An earlier separation', 'Chalcedon’s definition of Christ divides communities long before 1054. Oriental Orthodox churches do not accept that council.', null, 'chalcedon'],
      ['1054', 'Rome and Constantinople', 'Papal representatives and a local synod exchange condemnations amid disputes over authority and worship.', null, 'schism'],
      ['1204', 'The Fourth Crusade', 'Latin crusaders sack Constantinople and establish a rival political and church order, deepening mistrust.'],
      'luther',
      ['1545–63', 'Catholic reform', 'The Council of Trent defines Catholic teaching on Scripture, tradition, and justification amid the Western divisions.'],
      ['1965', 'A joint declaration', 'Pope Paul VI and Patriarch Athenagoras set aside the condemnations of 1054 as the Second Vatican Council draws to a close.', null, 'vatican2']
    ]);
  religion('spread-of-christianity', 'Spread of Christianity Timeline', 'journey-2 aksum nestorian-china cyril-methodius carey',
    'Christian communities traveled along Mediterranean sea routes, Red Sea trading networks and roads to the Tang capital. Translation often left a clearer historical trace than the first arrival of believers.',
    'A date for a mission or royal conversion need not mark the first local Christian. Indian churches, for example, long predate the modern European missions.', 'christianity missionary-journeys church-history spread-of-islam', [
      ['1st century', 'Antioch to Cyprus', 'A mixed leadership group in Syrian Antioch sends Barnabas and Saul overseas.', 'Acts 13:1–5', 'journey-1'],
      'journey-2',
      ['4th century', 'Aksum', 'Under King Ezana, crosses appear on coinage in the kingdom centered in today’s Ethiopia and Eritrea.', null, 'aksum'],
      'nestorian-china', 'cyril-methodius',
      ['16th century', 'Americas', 'Catholic missions accompany European conquest. Indigenous Christians translate, teach, and reshape local religious practice amid coercion and resistance.'],
      ['1793', 'Bengal', 'William Carey arrives in India. The later Serampore mission brings local scholars and European missionaries together in translation and printing.', null, 'carey'],
      ['1906', 'Los Angeles', 'Participants in the Azusa Street revival carry Pentecostal teaching across continents, encountering other local revivals.', null, 'pentecostal']
    ]);
  religion('hinduism', 'Origins of Hinduism Timeline', 'vedic gupta mughal',
    'Hindu traditions have no single founder. Vedic recitation, philosophical inquiry, worship in temples, and devotional poetry each have histories that overlap and continue today.',
    'These are broad estimates for oral and literary layers. The undeciphered Indus script makes it difficult to connect particular objects securely to later Hindu practices.', 'world-religions buddhism jainism sikhism', [
      ['2nd millennium BC', 'Early Vedic hymns', 'The oldest layers of the Rigveda take shape in northwestern South Asia. Priestly families preserve hymns by recitation.', null, 'vedic'],
      ['1st millennium BC', 'The early Upanishads', 'Dialogues explore self, ultimate reality, action, and rebirth. The dates of individual teachings remain uncertain.'],
      ['Around the turn of the era', 'The Bhagavad Gita', 'Within the Mahabharata, Krishna teaches Arjuna about duty, knowledge, and devotion. The epic develops over many centuries.'],
      ['4th–6th centuries AD', 'Images and temples', 'Gupta-era shrines and sculpture preserve evidence of worship of Vishnu, Shiva, and other deities.', null, 'gupta'],
      ['6th–9th centuries', 'Tamil devotion', 'Poet-saints sing of Vishnu and Shiva in Tamil, associating particular hymns with particular sacred places.'],
      ['19th century', 'Reform movements', 'Organizations such as the Arya Samaj appeal to Vedic authority in debates over education and religious practice under British rule.', null, 'raj']
    ]);
  religion('buddhism', 'Origins of Buddhism Timeline', 'buddha ashoka mauryan',
    'Buddhist accounts begin with the awakening of Gautama in northern India. Several generations later, inscriptions of Ashoka offer dated evidence for communities of monks and nuns.',
    'The chart uses the traditional 563–483 BC estimate. Many historians place the Buddha’s death nearer 400 BC. Accounts of the first councils differ between Buddhist schools.', 'world-religions spread-of-buddhism hinduism jainism', [
      ['6th–5th centuries BC', 'Leaving home', 'In Buddhist biographies, Siddhartha Gautama leaves household life to seek an end to suffering.', null, 'buddha'],
      ['Bodh Gaya', 'Awakening', 'Tradition locates the awakening under a tree after Gautama turns away from extreme austerities.'],
      ['Sarnath', 'A first teaching', 'The discourse on turning the wheel of Dharma (SN 56.11) presents the middle way and four noble truths.'],
      ['After his death', 'Remembering together', 'Council traditions describe monks reciting teachings and rules for the community. Oral transmission continues for centuries.'],
      ['3rd century BC', 'Ashoka’s inscriptions', 'The Mauryan emperor records a visit to Lumbini, identified in the inscription as the Buddha’s birthplace.', null, 'ashoka'],
      ['Around the turn of the era', 'New scriptures', 'Early Mahayana texts circulate alongside older collections, with growing attention to the path of the bodhisattva.']
    ]);
  religion('spread-of-buddhism', 'Spread of Buddhism Timeline', 'ashoka qin-han tang',
    'Follow Buddhist texts from South Asia to Sri Lanka, China, Korea, Japan, and Tibet. Translators carried teachings across languages as merchants and pilgrims crossed political frontiers.',
    'Court chronicles often give a formal reception date. Travelers and small communities could have arrived earlier. The routes below operated at the same time.', 'buddhism confucianism world-religions', [
      ['3rd century BC', 'Sri Lanka', 'Sri Lankan chronicles connect the arrival of Mahinda with Ashoka’s reign. Monastic centers develop at Anuradhapura.', null, 'ashoka'],
      ['2nd century AD', 'China', 'An Shigao translates Buddhist works at Luoyang under the Han. His work gives firmer evidence than legends of a first imperial encounter.', null, 'qin-han'],
      ['4th century', 'Korean kingdoms', 'Court records associate official receptions in Goguryeo and Baekje with missions from China.', null, 'korea'],
      ['6th century', 'Japan', 'A mission from Baekje brings Buddhist images and texts to the Yamato court. Accounts differ between 538 and 552.'],
      ['7th century', 'A return journey', 'Xuanzang travels from Tang China to India and returns with manuscripts for a major translation project.', null, 'tang'],
      ['8th century', 'Tibet', 'Royal support for Samye monastery brings Indian teachers and Tibetan translators together.']
    ]);
  religion('jainism', 'Jainism and Mahavira Timeline', 'mahavira mauryan mughal',
    'Jains remember Mahavira as the twenty-fourth tirthankara, a teacher who shows a way across the cycle of rebirth. The historical record also includes donors, inscriptions, and councils.',
    'Traditional dates for Mahavira include 599–527 BC. Some reconstructions put him later. The traditions of the two major Jain communities differ about early councils and texts.', 'hinduism buddhism world-religions', [
      ['Before Mahavira', 'Parshva', 'Jain tradition recognizes an earlier teacher, Parshva, as the twenty-third tirthankara. His dates are uncertain.'],
      ['6th–5th centuries BC', 'Mahavira', 'Accounts locate his teaching in eastern India. Nonviolence extends to the smallest forms of life.', null, 'mahavira'],
      ['3rd century BC', 'Imperial evidence', 'Ashoka’s seventh pillar edict mentions the Nirgranthas, generally identified with Jains, among several communities.', null, 'ashoka'],
      ['Early centuries AD', 'Monks and laity', 'Inscriptions at Mathura record gifts by women and men and name teachers and monastic lineages.'],
      ['5th–6th centuries', 'Valabhi', 'Shvetambara tradition associates a council here with recording its canon. Digambara Jains do not accept that collection as the original teachings.'],
      ['16th century', 'Akbar’s court', 'The Jain teacher Hiravijaya Suri discusses nonviolence with the Mughal emperor.', null, 'mughal']
    ]);
  religion('sikhism', 'Origins of Sikhism Timeline', 'sikhism mughal raj',
    'Ten human Gurus shaped Sikh life in the Punjab. A collection of hymns became central to worship and ultimately received the continuing authority of the Guru.',
    'The dates distinguish the compilation of the Adi Granth from recognition of the Guru Granth Sahib as eternal Guru. Sikh history spans both sides of today’s India–Pakistan border.', 'hinduism islam world-religions', [
      'sikhism',
      ['Late 1500s', 'Amritsar', 'Guru Ram Das develops the settlement around a sacred pool. Guru Arjan continues work on the place of worship.'],
      ['1604', 'Adi Granth', 'Guru Arjan compiles hymns of the Gurus alongside compositions by other devotional poets. The volume is installed at Amritsar.'],
      ['1606', 'Death of Guru Arjan', 'The fifth Guru dies in Mughal custody. Sikhs remember his death as martyrdom.', null, 'mughal'],
      ['1699', 'Khalsa', 'Guru Gobind Singh inaugurates an initiated community at Anandpur during Vaisakhi.'],
      ['1708', 'Continuing authority', 'Sikh tradition holds that the tenth Guru ends the succession of human Gurus and directs Sikhs to the Guru Granth Sahib.']
    ]);
  religion('confucianism', 'Confucius and Confucianism Timeline', 'confucius zhou qin-han song',
    'Confucius presented himself as a transmitter of older wisdom. His conversations became classroom texts and eventually part of the curriculum for imperial officials.',
    'The Analects grew over generations. Modern labels such as religion, philosophy, and civic ritual each describe only part of the tradition.', 'world-religions spread-of-buddhism', [
      ['Before Confucius', 'Zhou models', 'Ritual practices and memories of early Zhou rulers supply examples of ordered family and public life.', null, 'zhou'],
      ['551–479 BC', 'A teacher from Lu', 'The traditional lifespan of Kongzi overlaps the rebuilding of Jerusalem’s temple. Analects 2.3 contrasts rule by punishment with leadership through virtue.', null, 'confucius'],
      ['4th–3rd centuries BC', 'Disagreement about human nature', 'Mencius emphasizes moral beginnings in everyone. Xunzi stresses the transformative work of deliberate training.'],
      ['2nd century BC', 'Han learning', 'Imperial patronage gives specialists in the classics a place in official education.', null, 'qin-han'],
      ['12th century AD', 'Four Books', 'Zhu Xi’s commentaries bring the Analects, Mencius, Great Learning, and Doctrine of the Mean together in a program of study.', null, 'song'],
      ['1905', 'Examinations abolished', 'The Qing government ends the imperial civil service examination system. Study of the classics continues outside that route to office.', null, 'qing']
    ]);

  const lists = { 'miracles-of-jesus': 'Miracles of Jesus', 'parables-of-jesus': 'Parables of Jesus', 'pauls-letters': 'Paul’s Letters' };
  for (const { category, slug, title, ids, lede, note, related, rows } of pages.values()) {
    const milestones = rows.map((row) => {
      const item = typeof row === 'string' ? BY[row] : null;
      if (!item && !Array.isArray(row)) throw Error(`Unknown milestone ${row} for ${slug}`);
      const [when, heading, detail, passage, id] = item
        ? [fmtRange(item), item.title, item.text, item.refs[0], item.id] : row;
      const chart = id ? `<a class="tl-link" href="/#${id}" aria-label="${esc(BY[id].title)} on the full chart">View on chart →</a>` : '';
      return `<li><span class="tl-when">${esc(when)}</span><div><strong>${esc(heading)}</strong>
        <div class="tl-detail">${esc(detail)}<div class="refs">${passage ? refLink(passage) : ''}${chart}</div></div></div></li>`;
    }).join('\n');
    const links = related.split(' ').map((key) => {
      const page = pages.get(key);
      const path = lists[key] ? 'lists' : page.category;
      return `<li><a href="/${path}/${key}/">${esc(lists[key] || page.title)}</a></li>`;
    }).join('');
    const body = `<aside class="note"><b>Reading the timeline</b>${esc(note)}</aside>
      <div class="tl-heading"><h2>${rows.length} milestones</h2><button hidden type="button" aria-expanded="true" aria-controls="milestones">Hide details</button></div>
      <ol id="milestones" class="tl">${milestones}</ol>
      <h2>Related reading</h2><ul class="plain">${links}</ul>`;
    add(category, slug, title, lede, body, { ids, css: 'timelines.css', js: ['timelines.js'] });
  }
};
