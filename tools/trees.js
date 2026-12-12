// Each row has a caption, a passage and a diagram. > groups children under
// parents; ~ gives a list in source order, not necessarily every generation.
module.exports = ({ add, BY, esc, href, refLink, miniChart }) => {
  const rows = {
    eden: ["Children named in Genesis", "Genesis 4:1–2,25", "Adam+Eve>Cain,Abel,Seth"],
    cain: ["Cain’s line", "Genesis 4:17–18", "Cain~Enoch (Cain’s line)~Irad~Mehujael~Methushael~Lamech (Cain’s line)"],
    adah: ["Adah’s sons", "Genesis 4:19–21", "Lamech (Cain’s line)+Adah>Jabal,Jubal"],
    zillah: ["Zillah’s children", "Genesis 4:22", "Lamech (Cain’s line)+Zillah>Tubal-cain,Naamah (Genesis)"],
    seth: ["From Adam through Seth", "Genesis 5:1–20", "Adam~Seth~Enosh~Kenan~Mahalalel~Jared"],
    enoch: ["From Jared to the flood generation", "Genesis 5:18–32", "Jared~Enoch~Methuselah~Lamech~Noah"],
    noah: ["Noah’s sons", "Genesis 9:18–19", "Noah>Shem,Ham,Japheth"],
    japheth: ["Japheth’s branch", "Genesis 10:2–5", "Japheth>Gomer,Magog,Madai,Javan,Tubal,Meshech,Tiras"],
    ham: ["Ham’s branch", "Genesis 10:6–20", "Ham>Cush,Mizraim,Put,Canaan"],
    shem: ["Shem’s branch", "Genesis 10:21–22", "Shem>Elam,Asshur,Arphaxad,Lud,Aram"],
    eber: ["Two branches at Eber", "Genesis 10:24–25", "Eber>Peleg,Joktan"],
    peleg: ["Shem to Peleg · Hebrew text", "Genesis 11:10–19", "Shem~Arphaxad~Shelah (Eber’s father)~Eber~Peleg"],
    terah: ["Peleg to Terah", "Genesis 11:18–26", "Peleg~Reu~Serug~Nahor (Terah’s father)~Terah"],
    sons: ["Terah’s three sons", "Genesis 11:26–28", "Terah>Abraham,Nahor,Haran"],
    haran: ["Haran’s children", "Genesis 11:27–29", "Haran>Lot,Milcah,Iscah"],
    lot: ["Lot’s sons by his daughters", "Genesis 19:30–38", "Lot>Moab,Ben-ammi"],
    nahor: ["Milcah’s sons", "Genesis 22:20–23", "Nahor+Milcah>Uz,Buz,Kemuel,Chesed,Hazo,Pildash,Jidlaph,Bethuel"],
    bethuel: ["Bethuel’s household", "Genesis 24:15,29,50", "Bethuel>Rebekah,Laban"],
    laban: ["Laban’s daughters", "Genesis 29:15–18", "Laban>Leah,Rachel"],
    hagar: ["Hagar and Abraham (then Abram)", "Genesis 16:15–16", "Abraham+Hagar>Ishmael"],
    sarah: ["Sarah and Abraham", "Genesis 21:1–7", "Abraham+Sarah>Isaac"],
    keturah: ["Keturah’s six sons", "Genesis 25:1–4", "Abraham+Keturah>Zimran,Jokshan,Medan,Midian,Ishbak,Shuah"],
    midian: ["Midian’s sons", "Genesis 25:4", "Midian>Ephah,Epher,Hanoch,Abida,Eldaah"],
    ishmael: ["Twelve sons, twelve chiefs", "Genesis 25:12–18", "Ishmael>Nebaioth,Kedar,Adbeel,Mibsam,Mishma,Dumah,Massa,Hadad,Tema,Jetur,Naphish,Kedemah"],
    mahalath: ["Nebaioth’s sister", "Genesis 28:9", "Ishmael>Mahalath"],
    esau: ["A marriage within Abraham’s family", "Genesis 28:6–9", "Esau+Mahalath", "spouse"],
    edom: ["Esau’s sons in Canaan", "Genesis 36:1–5", "Esau>Eliphaz,Reuel,Jeush,Jalam,Korah (Edom)"],
    amalek: ["Timna’s son", "Genesis 36:12", "Eliphaz+Timna>Amalek"],
    twins: ["The twins", "Genesis 25:19–26", "Isaac+Rebekah>Esau,Jacob"],
    leah: ["Leah · six sons and a daughter", "Genesis 29:31–35; Genesis 30:17–21", "Jacob+Leah>Reuben,Simeon,Levi,Judah,Issachar,Zebulun,Dinah"],
    bilhah: ["Bilhah · Rachel’s servant", "Genesis 30:1–8", "Jacob+Bilhah>Dan,Naphtali"],
    zilpah: ["Zilpah · Leah’s servant", "Genesis 30:9–13", "Jacob+Zilpah>Gad,Asher"],
    rachel: ["Rachel’s sons", "Genesis 35:16–26", "Jacob+Rachel>Joseph,Benjamin"],
    joseph: ["Born in Egypt", "Genesis 41:45,50–52", "Joseph+Asenath>Manasseh (Joseph’s son),Ephraim"],
    manasseh: ["Manasseh’s descendants", "Numbers 26:28–30", "Manasseh (Joseph’s son)~Machir~Gilead"],
    judah: ["Judah’s first three sons", "Genesis 38:1–5", "Judah>Er,Onan,Shelah (Judah’s son)"],
    tamar: ["Tamar’s twins", "Genesis 38:24–30", "Judah+Tamar>Perez,Zerah"],
    perez: ["Perez to Boaz", "Ruth 4:18–21", "Perez~Hezron~Ram~Amminadab~Nahshon~Salmon~Boaz"],
    levi: ["The three Levitical branches", "Exodus 6:16", "Levi>Gershon,Kohath,Merari"],
    kohath: ["Kohath’s branch", "Exodus 6:18–21", "Kohath~Amram"],
    amram: ["Three siblings", "Numbers 26:59", "Amram+Jochebed>Aaron,Moses,Miriam"],
    moses: ["Zipporah’s sons", "Exodus 18:1–6", "Moses+Zipporah>Gershom,Eliezer"],
    aaron: ["Aaron and Elisheba", "Exodus 6:23", "Aaron+Elisheba>Nadab (Aaron’s son),Abihu,Eleazar,Ithamar"],
    eleazar: ["The next priestly generation", "Exodus 6:25", "Eleazar>Phinehas"],
    naomi: ["The family that left Bethlehem", "Ruth 1:1–5", "Elimelech+Naomi>Mahlon,Chilion"],
    mahlon: ["Ruth’s first marriage", "Ruth 4:9–10", "Mahlon+Ruth", "spouse"],
    ruth: ["The child the neighbors celebrated", "Ruth 4:13–17", "Boaz+Ruth>Obed"],
    obed: ["Obed to David", "Ruth 4:17,21–22", "Obed~Jesse~David"],
    jesse: ["Jesse’s sons in Chronicles", "1 Chronicles 2:13–15", "Jesse>Eliab,Abinadab,Shimea,Nethanel,Raddai,Ozem,David"],
    saul: ["Children named in Samuel", "1 Samuel 14:49", "Saul>Jonathan,Ishvi,Malchi-shua,Merab,Michal"],
    michal: ["A marriage between royal houses", "1 Samuel 18:20–28", "Michal+David", "spouse"],
    jonathan: ["Jonathan’s surviving son", "2 Samuel 4:4", "Jonathan>Mephibosheth"],
    hebron: ["David’s sons born in Hebron", "2 Samuel 3:2–5", "David>Amnon,Chileab,Absalom,Adonijah,Shephatiah,Ithream"],
    bathsheba: ["Bathsheba (Bath-shua) in Jerusalem", "1 Chronicles 3:5", "David+Bathsheba>Shimea (David’s son),Shobab,Nathan (David’s son),Solomon"],
    rehoboam: ["Solomon’s successor", "1 Kings 14:21", "Solomon+Naamah (Ammonite)>Rehoboam"],
    kings: ["From Rehoboam to Jehoram", "1 Chronicles 3:10–11", "Rehoboam~Abijah~Asa~Jehoshaphat~Jehoram (Judah)"],
    omitted: ["Three kings omitted by Matthew", "1 Chronicles 3:11–12", "Jehoram (Judah)~Ahaziah (Judah)~Joash (Judah)~Amaziah~Uzziah"],
    judahKings: ["Uzziah (Azariah) to Josiah", "1 Chronicles 3:12–14", "Uzziah~Jotham~Ahaz~Hezekiah~Manasseh (Judah)~Amon~Josiah"],
    exile: ["At the exile", "1 Chronicles 3:15–16", "Josiah~Jehoiakim~Jehoiachin"],
    return: ["Matthew’s line after the exile", "Matthew 1:12–16", "Jehoiachin~Shealtiel~Zerubbabel~Abiud~Eliakim~Azor~Zadok~Achim~Eliud~Eleazar (Matthew)~Matthan~Jacob (Matthew)~Joseph of Nazareth"],
    luke: ["Luke’s line · selected names in reverse reading order", "Luke 3:23–31", "David~Nathan (David’s son)~…~Neri~Shealtiel~Zerubbabel~Rhesa~…~Heli~Joseph of Nazareth", "alternative"],
    marriage: ["Mary’s husband", "Matthew 1:16,24–25", "Mary+Joseph of Nazareth", "spouse"],
    mary: ["Mother and child", "Luke 2:4–7", "Mary>Jesus"],
    household: ["Joseph’s role in Jesus’ household", "Luke 2:41–52; Luke 3:23", "Joseph of Nazareth+Jesus", "household"],
    brothers: ["Called Jesus’ brothers in Mark", "Mark 6:3", "Jesus>James,Joses,Judas (Mark 6),Simon (Mark 6)", "brothers"],
    maryKin: ["Kinship of unspecified degree", "Luke 1:36", "Mary+Elizabeth", "relative"],
    john: ["The child of the priest and his wife", "Luke 1:5–17,57–63", "Zechariah (Luke)+Elizabeth>John the Baptist"],
  };

  const pages = require("./content/trees.json");
  const ids = { Rachel: "rachel-leah", Leah: "rachel-leah", "John the Baptist": "john-baptist",
    "Jehoram (Judah)": "jehoram-j", "Ahaziah (Judah)": "ahaziah-j", "Joash (Judah)": "joash-j", "Manasseh (Judah)": "manasseh" };
  const links = {};
  // Co-parenthood alone does not establish a marriage (e.g. Judah and Tamar).
  const edges = [
    ["Adam", "Eve", "spouse", "Genesis 3:20"],
    ["Abraham", "Sarah", "spouse", "Genesis 17:15"],
    ["Isaac", "Rebekah", "spouse", "Genesis 24:67"],
    ["Jacob", "Leah", "spouse", "Genesis 29:21–28"],
    ["Jacob", "Rachel", "spouse", "Genesis 29:28–30"],
    ["Moses", "Zipporah", "spouse", "Exodus 2:21"],
    ["Boaz", "Ruth", "spouse", "Ruth 4:13"],
    ["David", "Bathsheba", "spouse", "2 Samuel 11:27"]
  ];
  function person(name) {
    const id = ids[name] || name.toLowerCase();
    if (!BY[id] || !["people", "israel", "judah"].includes(BY[id].lane)) return esc(name);
    links[name] = href(id);
    return `<a href="${href(id)}">${esc(name)}</a>`;
  }
  const diagrams = {};
  for (const [key, [caption, ref, expression, kind]] of Object.entries(rows)) {
    const [head, children] = expression.split(">");
    const parents = head.split("+");
    const line = head.split("~");
    const chips = names => `<ul class="chips">${names.map(n => `<li>${person(n)}</li>`).join("")}</ul>`;
    let diagram;
    if (children) {
      const names = children.split(",");
      for (const p of parents) for (const n of names) edges.push([p, n, kind || "child", ref]);
      diagram = kind === "brothers" ? chips(names) : `${parents.map(person).join(" + ")}<div class="twigs">${chips(names)}</div>`;
    } else if (line.length > 1) {
      if (!kind) line.slice(1).forEach((n, i) => edges.push([line[i], n, "line", ref]));
      diagram = line.map(person).join(" → ");
    } else {
      edges.push([...parents, kind, ref]);
      diagram = parents.map(person).join(kind === "household" ? " raised " : kind === "relative" ? " and " : " married ");
    }
    diagrams[key] = `<details class="branch"><summary>${esc(caption)}</summary><div>${diagram}</div><p class="refs">${ref.split("; ").map(refLink).join(" ")}</p></details>`;
  }

  const assets = { css: "trees.css", js: ["trees.js"] };
  const treeLink = key => `<a href="/family-trees/${key}/">${esc(pages[key].title)}</a>`;
  for (const [slug, page] of Object.entries(pages)) {
    const { title, lede, ids, branches, question, answer, refs, related } = page;
    const items = ids.map(id => BY[id]);
    const chart = miniChart(Math.min(...items.map(o => o.start)), Math.max(...items.map(o => o.end ?? o.start)), items, ids[0], { minWidth: 0, caption: "Open the full timeline" });
    const body = `<h2>Explore the branches</h2>
      <p class="d">Open a branch to see the names and passage. Indented groups belong to the family above. Arrows follow a genealogy and may skip generations.</p>
      <div class="branches">${branches.map((k, i) => i < 2 ? diagrams[k].replace("<details", "<details open") : diagrams[k]).join("")}</div>
      <h2>${esc(question)}</h2>${answer.map(p => `<p>${esc(p)}</p>`).join("")}
      <p class="refs">${refs.map(refLink).join(" ")}</p>
      <h2>On the timeline</h2><p class="d">Approximate placements, not proof of a date or relationship. Kings are shown by reign.</p>${chart}
      <h2>Follow another branch</h2><ul class="plain">${related.map(k => `<li>${treeLink(k)}</li>`).join("")}<li><a href="/study-tools/genealogy-explorer/">Find a relationship in the genealogy explorer →</a></li></ul>`;
    add("family-trees", slug, title, lede, body, { ...assets, ids });
  }

  const names = [...new Set(edges.flatMap(([a, b]) => [a, b]))].sort();
  const select = (label, initial) => `<label>${label}<select>${names.map(n => `<option${initial === n ? " selected" : ""}>${esc(n)}</option>`).join("")}</select></label>`;
  add("tools", "genealogy-explorer", "Bible Genealogy Explorer", "Choose two people to trace a family connection, one passage at a time. Try Ruth and David, or Joseph and Moses.",
    `<div id="kinship" hidden data-family="${esc(JSON.stringify({ edges, links }))}">
      <form>${select("From", "Ruth")}${select("To", "David")}<button>Find relationship</button></form>
      <div aria-live="polite"></div></div>
      <noscript>Enable JavaScript for the finder or browse the family trees below.</noscript>
      <h2>How to read the path</h2>
      <p>After checking for a direct link, the finder looks for a line of descent or a shared ancestor, then for a connection through marriage or other family ties. It shows one route, not every way the two people might be related. A step in a genealogy can span generations, so don’t use the number of steps to count cousins.</p>
      <p>The names come from selected passages, not a complete register. Joseph is Jacob’s son; Joseph of Nazareth is Mary’s husband. For the latter’s ancestry the finder follows Matthew after the exile, not a blend of Matthew and Luke. Joseph’s role in Jesus’ household is distinct from biological descent.</p>
      <ul class="plain">${["ruth", "moses", "matthew-vs-luke"].map(k => `<li>${treeLink(k)}</li>`).join("")}<li><a href="/family-trees/">All family trees →</a></li></ul>`, assets);
};
