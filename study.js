(() => {
  const form = document.querySelector(".study-form");
  const tool = form.dataset.tool;
  const output = form.querySelector("output");
  const el = id => document.getElementById(id);
  form.hidden = false;
  if (tool === "plan") {
    const boxes = [...document.querySelectorAll(".study-plan input")];
    const key = "bible-reading-progress";
    try {
      const read = new Set(JSON.parse(localStorage.getItem(key)));
      boxes.forEach(box => box.checked = read.has(box.value));
    } catch { form.querySelector("small").textContent = "Progress is available for this session only."; }
    function count() {
      const done = boxes.filter(box => box.checked).map(box => box.value);
      output.value = `${done.length} of ${boxes.length} books read`;
      return done;
    }
    count();
    document.addEventListener("change", () => {
      const done = count();
      try { localStorage.setItem(key, JSON.stringify(done)); }
      catch { form.querySelector("small").textContent = "Progress is available for this session only."; }
    });
    return;
  }
  if (tool === "place-explorer") {
    const rows = document.querySelectorAll("[data-topics]");
    function filter() {
      const query = el("place").value.trim().toLowerCase(), id = el("topic").value;
      let n = 0;
      for (const row of rows) {
        row.hidden = !row.textContent.toLowerCase().includes(query) || !!id && !row.dataset.topics.split(" ").includes(id);
        if (!row.hidden) n++;
      }
      output.value = n ? `${n} ${n === 1 ? "result" : "results"}` : "No matches. Try clearing a filter.";
    }
    el("place").oninput = filter;
    el("topic").onchange = filter;
    filter();
    return;
  }
  const date = n => n < 0 ? `${-n} BC` : `AD ${n}`;
  const distance = (x,y) => Math.abs((x < 0 ? x+1 : x) - (y < 0 ? y+1 : y));
  const age = tool === "age-calculator", overlap = tool === "contemporary-finder";
  const lives = "adam seth enosh kenan mahalalel jared enoch methuselah lamech noah shem peleg terah abraham isaac jacob ishmael joseph moses aaron sarah jesus".split(" ");
  const choices = ITEMS.filter(i => !age || lives.includes(i.id)).sort((a,b) => a.title.localeCompare(b.title));
  const query = new URLSearchParams(location.search);
  for (const [id,initial] of [["a",age ? "moses" : overlap ? "daniel" : "exodus"],["b",overlap ? "ezekiel" : "first-temple"]]) {
    const select = el(id);
    if (!select) continue;
    for (const i of choices) select.add(new Option(`${i.title} · ${date(i.start)}${i.end ? ` – ${date(i.end)}` : ""}`, i.id));
    select.value = query.get(id);
    if (!select.value) select.value = initial;
  }
  const matches = el("matches");
  function show(title, items) {
    if (!items.length) return;
    const heading = document.createElement("h2"), list = document.createElement("ul");
    heading.textContent = title;
    list.className = "plain";
    for (const i of items) {
      const li = document.createElement("li"), link = document.createElement("a");
      link.href = `/#${i.id}`;
      link.textContent = i.title;
      li.append(link, ` · ${date(i.start)}${i.end ? ` – ${date(i.end)}` : ""}`);
      list.append(li);
    }
    matches.append(heading,list);
  }
  function update() {
    matches.replaceChildren();
    const a = choices.find(i => i.id === el("a")?.value), b = choices.find(i => i.id === el("b")?.value);
    if (b) {
      const start = Math.max(a.start,b.start), end = Math.min(a.end ?? a.start,b.end ?? b.start);
      const n = overlap ? distance(start,end) : distance(a.start,b.start);
      const years = `${n.toLocaleString("en-US")} ${n === 1 ? "year" : "years"}`;
      output.value = !overlap ? `${years} between starts` : start > end ? `${years} apart` : start === end ? `Shared year: ${date(start)}` : `${years} of overlap · ${date(start)} – ${date(end)}`;
      show("On the chart", [...new Set([a,b])]);
      if (overlap) show(`Other figures during this period: ${a.title}`, ITEMS.filter(i => i.lane === "people" && i !== a && i !== b && i.start <= (a.end ?? a.start) && (i.end ?? i.start) >= a.start));
      return;
    }
    const bc = el("era").value === "BC";
    const input = el("year");
    input.max = bc ? -RANGE.start : NOW;
    if (!input.validity.valid) { output.value = `Enter a whole year from 1 to ${input.max}.`; return; }
    const y = input.valueAsNumber * (bc ? -1 : 1);
    if (age) {
      output.value = y < a.start || y > a.end ? `Outside ${a.title}’s chart lifespan (${date(a.start)} – ${date(a.end)}).` : `${a.title}: about age ${distance(a.start,y)} in ${date(y)}`;
      show("On the chart", [a]);
    } else {
      const current = ITEMS.filter(i => i.start <= y && (i.end ?? i.start) >= y);
      output.value = `${date(y)} · ${current.length} chart entries`;
      for (const lane of LANES) show(lane.name, current.filter(i => i.lane === lane.id));
    }
  }
  for (const select of form.querySelectorAll("select")) select.onchange = update;
  if (el("year")) el("year").oninput = update;
  update();
})();
