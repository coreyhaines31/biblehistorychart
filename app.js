(() => {
  const $ = (s) => document.querySelector(s);
  const scroller = $("#scroller"), track = $("#track"), lanesEl = $("#lanes");
  const ticksEl = $("#ticks"), erasEl = $("#eras"), gridEl = $("#grid");
  const syncLine = $("#sync-line"), hoverLine = $("#hover-line");
  const details = $("#details"), detailsBody = $("#details-body"), linksEl = $("#links");
  const zoomRange = $("#zoom-range");

  const LANE_BY_ID = Object.fromEntries(LANES.map((l) => [l.id, l]));
  const ITEM_BY_ID = Object.fromEntries(ITEMS.map((i) => [i.id, i]));
  const SPAN = RANGE.end - RANGE.start;
  const PAD = 36, MAX_PPY = 60, ROW_H = 35, LANE_HEAD = 36, MAX_ROWS = window.innerWidth <= 700 ? 3 : 4, RULER_H = 50;
  const RANK_PPY = { 2: 0.9, 3: 3 }; // pixels per year at which rank 2 and 3 items appear

  let hiddenLanes = new Set();
  try { hiddenLanes = new Set(JSON.parse(localStorage.getItem("hiddenLanes") || "[]")); } catch {}
  const saveLanes = () => { try { localStorage.setItem("hiddenLanes", JSON.stringify([...hiddenLanes])); } catch {} };
  let ppy = 1;           // pixels per year
  let selected = null;
  let related = new Set(); // what happened at the same time as the selected item
  let linked = new Set();  // the specific people and events among them, which get a line on the chart
  let tied = new Set();    // items centuries away with a known connection (TIES in data.js)
  let kin = new Set();     // parents and children of the selected person (FAMILY in data.js)
  const PARENTS = {}, CHILDREN = {};
  for (const [c, ps] of Object.entries(FAMILY)) for (const [p, note] of ps) {
    (PARENTS[c] ||= []).push({ id: p, note });
    (CHILDREN[p] ||= []).push({ id: c, note });
  }
  const TIES_BY = {};
  for (const t of TIES) for (const [from, to] of [[t.a, t.b], [t.b, t.a]]) (TIES_BY[from] ||= []).push({ id: to, note: t.note });
  let gliding = false;

  const LANE_ICON = {
    events: "book-open", people: "users", israel: "tent", judah: "crown", neighbors: "amphora", egypt: "pyramid",
    assyria: "swords", babylon: "castle", persia: "gem", greece: "landmark", rome: "shield", religion: "sparkles",
    books: "scroll-text", church: "church", europe: "mountain-snow", africa: "sun", southasia: "flower-2", eastasia: "mountain", americas: "wheat", oceania: "sailboat",
  };
  const POINT_ICON = {
    creation: "sun", flood: "waves", babel: "castle", "call-abram": "footprints", covenant: "handshake", sodom: "flame",
    "isaac-offered": "flame", "to-egypt": "footprints", exodus: "waves", sinai: "scroll-text", jericho: "castle",
    "ark-taken": "swords", "saul-anointed": "droplets", "david-goliath": "swords", "jerusalem-taken": "castle",
    "davidic-covenant": "handshake", division: "split", carmel: "flame", "samaria-falls": "swords", "hezekiah-siege": "shield",
    "josiah-reform": "scroll-text", "deport-605": "footprints", "deport-597": "footprints", "jerusalem-falls": "flame",
    "cyrus-decree": "scroll-text", "ezra-return": "footprints", walls: "hammer", "ot-closes": "book-open", desecration: "swords",
    hanukkah: "flame", "herod-temple": "hammer", nativity: "star", baptism: "droplets", crucifixion: "cross", pentecost: "flame",
    stephen: "cross", conversion: "sparkles", council: "users", "temple-destroyed": "flame", revelation: "scroll-text",
    qarqar: "swords", carchemish: "swords", "nineveh-falls": "swords", pompey: "swords", "sack-410": "swords", fire: "flame",
    "spain-711": "swords", "jerusalem-637": "swords", septuagint: "scroll-text", mishnah: "scroll-text", talmud: "scroll-text",
    zero: "scroll-text", paper: "scroll-text", quran: "book-open", hijra: "footprints", milan: "church", nicaea: "church",
    "state-church": "church", dome: "landmark",
    vulgate: "book-open", schism: "split", wycliffe: "book-open", gutenberg: "printer", luther: "hammer", kjv: "book-open",
    carey: "ship", pentecostal: "flame", "dead-sea-scrolls": "scroll-text", karbala: "swords", norman: "swords",
    "french-rev": "flag", "berlin-wall": "hammer", "mansa-musa": "gem", "apartheid-ends": "handshake", taj: "landmark",
    "india-independence": "flag", meiji: "crown", columbus: "ship", moon: "rocket", "first-fleet": "ship", federation: "flag",
    "spain-expulsion": "footprints", zionism: "flag", "six-day-war": "swords", saladin: "swords", "baghdad-sacked": "flame",
    "constantinople-falls": "swords", suez: "ship",
    plagues: "droplets", transfiguration: "sun", lazarus: "sparkles", "last-supper": "users", ascension: "sparkles",
    athanasius: "scroll-text", patrick: "ship", chalcedon: "church", benedict: "church", "nestorian-china": "footprints",
    "cyril-methodius": "book-open", hus: "flame",
  };
  const icon = (n) => (ICONS[n] ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>` : "");

  const x = (y) => PAD + (y - RANGE.start) * ppy;
  const yearAt = (px) => RANGE.start + (px - PAD) / ppy;
  const minPpy = () => Math.min(MAX_PPY, (scroller.clientWidth - PAD * 2) / SPAN);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const maxRank = () => (ppy >= RANK_PPY[3] ? 3 : ppy >= RANK_PPY[2] ? 2 : 1);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // Years: negative = BC, positive = AD (there is no year 0).
  const fmtYear = (y) => (y < 0 ? `${Math.max(1, -Math.round(y))} BC` : `AD ${Math.max(1, Math.round(y))}`);
  function fmtRange(it) {
    const c = it.approx ? "c. " : "";
    if (it.ongoing) return `${c}${fmtYear(it.start)} – today`;
    if (it.end == null) return c + fmtYear(it.start);
    if (it.start < 0 && it.end < 0) return `${c}${-it.start}–${-it.end} BC`;
    if (it.start > 0) return `${c}AD ${it.start}–${it.end}`;
    return `${c}${fmtYear(it.start)} – ${fmtYear(it.end)}`;
  }
  const duration = (it) => (it.end == null ? 0 : it.end - it.start - (it.start < 0 && it.end > 0 ? 1 : 0));

  const ctx = document.createElement("canvas").getContext("2d");
  const widths = new Map();
  function textW(s, font = "600 13px Inter, -apple-system, 'Segoe UI', sans-serif") {
    const key = font + s;
    if (!widths.has(key)) { ctx.font = font; widths.set(key, Math.ceil(ctx.measureText(s).width)); }
    return widths.get(key);
  }

  /* ── Layout: pack each lane's items into rows so no label collides with another mark ──
   * Rows are assigned once per zoom level, so items never jump between rows while panning.
   * Near the end of the chart a label flips to the left of its mark instead of running off it.
   * Major items claim rows first, so they sit near the top of their lane. Minor items
   * that find no free row are left out until the reader zooms in. */
  const trackWidth = () => PAD * 2 + SPAN * ppy;
  let layout = [];

  function layoutLane(items) {
    const rows = [], placed = [];
    const limit = trackWidth() - 4;
    const order = [...items].sort((a, b) => (a.id === selected ? 0 : a.rank) - (b.id === selected ? 0 : b.rank));
    const keep = (it) => it.id === selected || related.has(it.id) || tied.has(it.id) || kin.has(it.id);
    for (const it of order) {
      const isBar = it.end != null;
      const w = isBar ? Math.max((it.end - it.start) * ppy, 4) : 18;
      const left = isBar ? x(it.start) : x(it.start) - 9;
      const lw = textW(it.title);
      let side = isBar && w >= lw + 18 ? "inside" : "outside";
      let from = left, to = side === "inside" ? left + w : left + (isBar ? w + 6 : 28) + lw;
      if (to > limit) { side = side === "inside" ? side : "before"; from = side === "before" ? left - (isBar ? 4 : 8) - lw : left; to = left + w; }
      let row = rows.findIndex((spans) => spans.every(([a, b]) => to + 8 <= a || b + 8 <= from));
      if (row === -1) {
        if (rows.length >= MAX_ROWS && it.rank > 1 && !keep(it)) continue;
        row = rows.push([]) - 1;
      }
      rows[row].push([from, to]);
      placed.push({ it, row, left, w, side, from, to });
    }
    return placed;
  }

  function itemHTML({ it, row, left, w, side }) {
    const isBar = it.end != null;
    const cls = ["item", isBar ? "bar" : "point", it.disputed && "disputed", it.id === selected && "selected", (linked.has(it.id) || tied.has(it.id) || kin.has(it.id)) && "related"].filter(Boolean).join(" ");
    const tip = `${it.title}, ${fmtRange(it)}${it.disputed ? " (date disputed)" : ""}`;
    const style = `left:${left.toFixed(1)}px;top:${LANE_HEAD + row * ROW_H}px;${isBar ? `width:${w.toFixed(1)}px;` : ""}`;
    return `<button type="button" class="${cls}" data-id="${it.id}" style="${style}" title="${esc(tip)}" aria-label="${esc(tip)}">${isBar ? '<span class="body"></span>' : `<span class="dot">${icon(POINT_ICON[it.id] || LANE_ICON[it.lane])}</span>`}<span class="label ${side}">${esc(it.title)}</span></button>`;
  }

  const byLane = Object.fromEntries(LANES.map((l) => [l.id, []]));
  for (const it of ITEMS) byLane[it.lane].push(it);
  for (const list of Object.values(byLane)) list.sort((a, b) => a.start - b.start || (b.end ?? b.start) - (a.end ?? a.start));

  function render() {
    ppy = Math.max(minPpy(), ppy);
    zoomRange.value = toSlider(ppy);
    track.style.width = `${trackWidth()}px`;
    const rank = maxRank();
    layout = LANES.map((lane) => layoutLane(byLane[lane.id].filter((it) => it.rank <= rank || it.id === selected || related.has(it.id) || tied.has(it.id) || kin.has(it.id))));
    lanesEl.innerHTML = LANES.map((lane, i) => {
      if (!hiddenLanes.has(lane.id)) return `<section class="lane" style="--c:${lane.color};height:${laneHeight(i)}px" aria-label="${esc(lane.name)}"><div class="lane-head">${icon(LANE_ICON[lane.id])}${esc(lane.name)}<button type="button" class="lane-hide" data-hide="${lane.id}" aria-label="Hide the ${esc(lane.name)} row">Hide</button></div></section>`;
      // A run of hidden rows shrinks to one thin strip in its place, with a chip to bring each back.
      if (i && hiddenLanes.has(LANES[i - 1].id)) return `<section class="lane off" hidden></section>`;
      let j = i;
      while (j < LANES.length && hiddenLanes.has(LANES[j].id)) j++;
      const chips = LANES.slice(i, j).map((l) => `<button type="button" class="lane-show" data-show="${l.id}" style="--c:${l.color}" title="Show this row" aria-label="Show the ${esc(l.name)} row">${icon("plus")}${esc(l.name)}</button>`).join("");
      const all = hiddenLanes.size > 1 && i === LANES.findIndex((l) => hiddenLanes.has(l.id)) ? `<button type="button" class="lane-show all" data-show="*">Show all rows</button>` : "";
      return `<section class="lane off" aria-label="Hidden rows"><div class="lane-shelf"><span class="shelf-label">Hidden:</span>${chips}${all}</div></section>`;
    }).join("");
    erasEl.innerHTML = ERAS.map((e) => {
      const w = (e.end - e.start) * ppy;
      const text = w > textW(e.title, "600 12px Inter, -apple-system, 'Segoe UI', sans-serif") + 18 ? esc(e.title) : "";
      return `<div class="era" data-era="${esc(e.title)}" title="${esc(e.title)}: ${fmtYear(e.start)} – ${fmtYear(e.end)}" style="left:${x(e.start)}px;width:${Math.max(w - 2, 1)}px;border-bottom:3px solid ${e.color}"><span>${text}</span></div>`;
    }).join("");
    stickyEras = ERAS.map((e, i) => ({ left: x(e.start), el: erasEl.children[i].firstChild, room: (e.end - e.start) * ppy - textW(e.title, "600 12px Inter, -apple-system, 'Segoe UI', sans-serif") - 20 }));
    drawItems();
    fitLanes(true);
    stickLabels();
    placeSyncLine();
    renderTicks();
    drawLinks();
    updateOverview();
    updateAtlas();
  }

  /* Only items within a screen's width of the view are in the page, so redraws stay cheap at any
   * zoom; scrolling near the edge of that stretch draws the next one. The selected item and the
   * items it links to are always drawn, so their lines have both ends. */
  let drawn = { lo: 0, hi: 0 };
  function drawItems() {
    const vw = scroller.clientWidth, lo = scroller.scrollLeft - vw, hi = scroller.scrollLeft + 2 * vw;
    drawn = { lo, hi };
    const keep = (id) => id === selected || related.has(id) || tied.has(id) || kin.has(id);
    const focused = document.activeElement?.closest?.(".item")?.dataset.id;
    [...lanesEl.children].forEach((sec, i) => {
      if (sec.classList.contains("off")) return;
      sec.innerHTML = sec.firstElementChild.outerHTML + layout[i].filter((p) => (p.to >= lo && p.from <= hi) || keep(p.it.id)).map(itemHTML).join("");
    });
    stickyBars = layout.flat().filter((p) => p.side === "inside")
      .map((p) => ({ ...p, el: lanesEl.querySelector(`[data-id="${p.it.id}"] .label`), room: p.w - textW(p.it.title) - 16 }))
      .filter((b) => b.el);
    if (focused) lanesEl.querySelector(`[data-id="${focused}"]`)?.focus({ preventScroll: true });
  }
  const nearEdge = () => { const vw = scroller.clientWidth, l = scroller.scrollLeft; return l - drawn.lo < vw / 2 || drawn.hi - l - vw < vw / 2; };

  /* Curved lines from the selected item to what happened at the same time. Each line ends
   * where the other item's name starts, so it follows labels that stick to the left edge. */
  function drawLinks() {
    if (!selected || gliding || mode === "map") { linksEl.innerHTML = ""; delete linksEl.dataset.for; return; }
    const base = lanesEl.getBoundingClientRect();
    const anchor = (id) => {
      const el = lanesEl.querySelector(`[data-id="${id}"]`);
      if (!el || !el.offsetParent || !el.parentElement.offsetHeight) return null;
      const r = (el.querySelector(".dot") || el.querySelector(".label")).getBoundingClientRect();
      const dot = el.classList.contains("point");
      return [(dot ? r.left + r.width / 2 : r.left - 4) - base.left, r.top + r.height / 2 - base.top];
    };
    const from = anchor(selected);
    if (!from) { linksEl.innerHTML = ""; delete linksEl.dataset.for; return; }
    const ends = [...[...linked].filter((id) => !tied.has(id) && !kin.has(id)).map((id) => [id, anchor(id), ""]),
      ...[...kin].map((id) => [id, anchor(id), "kin"]), ...[...tied].map((id) => [id, anchor(id), "tie"])]
      .filter(([, p]) => p);
    linksEl.style.top = `${lanesEl.offsetTop}px`;
    linksEl.setAttribute("width", track.offsetWidth);
    linksEl.setAttribute("height", lanesEl.offsetHeight);
    const d = ([tx, ty]) => {
      const my = (from[1] + ty) / 2;
      return `M${from[0].toFixed(1)} ${from[1].toFixed(1)}C${from[0].toFixed(1)} ${my.toFixed(1)} ${tx.toFixed(1)} ${my.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}`;
    };
    // Same selection: move the existing lines so their draw-in animation isn't restarted.
    if (linksEl.dataset.for === selected && linksEl.childElementCount === ends.length * 2) {
      ends.forEach(([, p], i) => {
        linksEl.children[2 * i].setAttribute("d", d(p));
        linksEl.children[2 * i + 1].setAttribute("cx", p[0].toFixed(1));
        linksEl.children[2 * i + 1].setAttribute("cy", p[1].toFixed(1));
      });
      return;
    }
    linksEl.dataset.for = selected;
    linksEl.innerHTML = ends.map(([id, p, k]) =>
      `<path class="${k}" data-to="${id}" ${k === "tie" ? "" : 'pathLength="1"'} d="${d(p)}"/><circle class="${k}" data-to="${id}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3"/>`).join("");
    linksEl.classList.remove("draw");
    void linksEl.getBoundingClientRect();
    linksEl.classList.add("draw");
  }

  /* A long bar that starts off the left edge keeps its name at the edge of the view. */
  let stickyBars = [], stickyEras = [];
  function stickLabels() {
    const edge = scroller.scrollLeft + 6;
    for (const b of [...stickyBars, ...stickyEras]) {
      const shift = clamp(edge - b.left, 0, b.room);
      b.el.style.transform = shift ? `translateX(${shift.toFixed(1)}px)` : "";
    }
  }

  /* Each lane is only as tall as the rows it uses on screen, so empty stretches of a lane
   * collapse entirely. Lanes grow at once while panning and shrink when panning stops;
   * the lane at the top of the view stays put so the chart doesn't jump vertically. */
  function laneHeight(i) {
    const lo = scroller.scrollLeft, hi = lo + scroller.clientWidth;
    let rows = 0;
    for (const p of layout[i]) if (p.to >= lo && p.from <= hi) rows = Math.max(rows, p.row + 1);
    return rows ? LANE_HEAD + rows * ROW_H + 7 : 0;
  }

  function fitLanes(shrink) {
    const lanes = lanesEl.children;
    const top = scroller.scrollTop + RULER_H;
    let anchor = null;
    for (const el of lanes) if (el.offsetTop + el.offsetHeight > top) { anchor = { el, off: el.offsetTop - scroller.scrollTop }; break; }
    let changed = false;
    layout.forEach((placed, i) => {
      if (lanes[i].classList.contains("off")) return;
      const h = laneHeight(i);
      const cur = lanes[i].offsetHeight;
      if (h > cur || (shrink && h < cur)) { lanes[i].style.height = `${h}px`; changed = true; }
      lanes[i].inert = !lanes[i].offsetHeight;
    });
    if (changed && anchor) scroller.scrollTop = anchor.el.offsetTop - anchor.off;
    gridEl.style.height = `${lanesEl.offsetHeight}px`;
    $("#suggestions").hidden = lanesEl.offsetHeight > scroller.clientHeight - 210 || !!selected || mode === "map";
    if (changed) drawLinks();
  }

  /* Ticks and grid lines are drawn only around the visible window. */
  function renderTicks() {
    const step = [1, 2, 5, 10, 25, 50, 100, 250, 500, 1000].find((s) => s * ppy >= 75) || 1000;
    const major = step >= 100 ? 1000 : step >= 10 ? 100 : 10;
    const vw = scroller.clientWidth;
    const from = Math.max(RANGE.start, yearAt(scroller.scrollLeft - vw));
    const to = Math.min(RANGE.end, yearAt(scroller.scrollLeft + 2 * vw));
    let ticks = "", lines = "";
    for (let y = Math.ceil(from / step) * step; y <= to; y += step) {
      const cls = y % major === 0 ? " major" : "";
      const text = y === 0 ? "BC | AD" : fmtYear(y);
      ticks += `<div class="tick${cls}" style="left:${x(y)}px">${text}</div>`;
      lines += `<div class="gridline${cls}" style="left:${x(y)}px"></div>`;
    }
    ticksEl.innerHTML = ticks + `<div class="hover-tag" hidden></div>`;
    gridEl.innerHTML = lines + ERAS.filter((e) => e.start <= to && e.end >= from).map((e) =>
      `<div class="era-band" style="left:${x(e.start)}px;width:${(e.end - e.start) * ppy}px;background:${e.color}"></div>`).join("");
  }

  function placeSyncLine() {
    const it = selected && ITEM_BY_ID[selected];
    syncLine.hidden = !it;
    if (it) syncLine.style.left = `${x(it.start)}px`;
  }

  /* ── Zoom ── */
  const toSlider = (p) => Math.round((1000 * Math.log(p / minPpy())) / Math.log(MAX_PPY / minPpy())) || 0;
  const fromSlider = (v) => minPpy() * Math.pow(MAX_PPY / minPpy(), v / 1000);

  /* Zoom and pan together over a moment, so the reader keeps their place. */
  let anim = 0;
  function glide(toPpy, toYear, at, done) {
    cancelAnimationFrame(anim);
    toPpy = clamp(toPpy, minPpy(), MAX_PPY);
    const fromPpy = ppy, fromYear = yearAt(scroller.scrollLeft + at);
    const T = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 380, t0 = performance.now();
    gliding = true;
    const frame = (now) => {
      const t = T ? Math.min(1, (now - t0) / T) : 1, e = 1 - Math.pow(1 - t, 3);
      ppy = Math.exp(Math.log(fromPpy) + (Math.log(toPpy) - Math.log(fromPpy)) * e);
      if (t === 1) gliding = false;
      track.style.width = `${trackWidth()}px`;
      scroller.scrollLeft = x(fromYear + (toYear - fromYear) * e) - at;
      render();
      zoomRange.value = toSlider(ppy);
      if (t < 1) anim = requestAnimationFrame(frame);
      else done?.();
    };
    anim = requestAnimationFrame(frame);
  }
  const glideZoom = (next) => { const at = scroller.clientWidth / 2; glide(next, yearAt(scroller.scrollLeft + at), at); };

  /* Wheel, pinch, and slider input can arrive many times a frame; apply only the latest once per frame. */
  let zoomReq = 0, zoomNext = null;
  const curPpy = () => zoomNext?.ppy ?? ppy;
  function setZoom(next, anchor = scroller.clientWidth / 2) {
    cancelAnimationFrame(anim);
    gliding = false;
    zoomNext = { ppy: clamp(next, minPpy(), MAX_PPY), anchor };
    if (zoomReq) return;
    zoomReq = requestAnimationFrame(() => {
      const { ppy: p, anchor: a } = zoomNext;
      zoomReq = 0;
      zoomNext = null;
      const year = yearAt(scroller.scrollLeft + a);
      ppy = p;
      track.style.width = `${trackWidth()}px`;
      scroller.scrollLeft = x(year) - a;
      render();
      zoomRange.value = toSlider(ppy);
    });
  }
  function showRange(start, end) {
    if (tour) endTour();
    if (selected) closeDetails();
    scroller.scrollTop = 0;
    glide((scroller.clientWidth - PAD * 2) / ((end - start) * 1.15), (start + end) / 2, scroller.clientWidth / 2);
  }

  $("#zoom-in").onclick = () => glideZoom(ppy * 1.8);
  $("#zoom-out").onclick = () => glideZoom(ppy / 1.8);
  zoomRange.oninput = () => setZoom(fromSlider(+zoomRange.value));

  scroller.addEventListener("wheel", (e) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    setZoom(curPpy() * Math.exp(-e.deltaY * 0.01), e.clientX - scroller.getBoundingClientRect().left);
  }, { passive: false });

  // Two-finger pinch on touch screens.
  let pinch = null;
  const touchDist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  scroller.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 2) return;
    const mid = (e.touches[0].clientX + e.touches[1].clientX) / 2;
    pinch = { d: touchDist(e.touches), ppy, anchor: mid - scroller.getBoundingClientRect().left };
  }, { passive: true });
  scroller.addEventListener("touchmove", (e) => {
    if (!pinch || e.touches.length !== 2) return;
    e.preventDefault();
    setZoom(pinch.ppy * touchDist(e.touches) / pinch.d, pinch.anchor);
  }, { passive: false });
  scroller.addEventListener("touchend", (e) => { if (e.touches.length < 2) pinch = null; });

  // Drag to pan with a mouse (touch already pans natively).
  let drag = null, dragged = false;
  scroller.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, left: scroller.scrollLeft, top: scroller.scrollTop };
    dragged = false;
  });
  window.addEventListener("pointermove", (e) => {
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!dragged && Math.hypot(dx, dy) > 5) { dragged = true; scroller.classList.add("dragging"); }
      if (dragged) { scroller.scrollLeft = drag.left - dx; scroller.scrollTop = drag.top - dy; }
    }
  });
  window.addEventListener("pointerup", () => { drag = null; scroller.classList.remove("dragging"); });
  scroller.addEventListener("click", (e) => { if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; } }, true);

  // Year under the mouse.
  scroller.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const px = scroller.scrollLeft + e.clientX - scroller.getBoundingClientRect().left;
    const tag = ticksEl.querySelector(".hover-tag");
    hoverLine.hidden = tag.hidden = false;
    hoverLine.style.left = tag.style.left = `${px}px`;
    tag.textContent = fmtYear(yearAt(px));
  });
  scroller.addEventListener("pointerleave", () => {
    hoverLine.hidden = true;
    const tag = ticksEl.querySelector(".hover-tag");
    if (tag) tag.hidden = true;
  });

  let tickFrame = 0, settle = 0;
  scroller.addEventListener("scroll", () => {
    if (gliding) return; // each glide frame already redraws everything
    cancelAnimationFrame(tickFrame);
    tickFrame = requestAnimationFrame(() => { if (nearEdge()) drawItems(); renderTicks(); fitLanes(false); stickLabels(); drawLinks(); updateOverview(); updateAtlas(); });
    clearTimeout(settle);
    settle = setTimeout(() => fitLanes(true), 250);
  });

  scroller.addEventListener("keydown", (e) => {
    const page = scroller.clientWidth / 3;
    if (e.key === "+" || e.key === "=") glideZoom(ppy * 1.5);
    else if (e.key === "-") glideZoom(ppy / 1.5);
    else if (e.key === "ArrowRight") scroller.scrollBy({ left: page, behavior: "smooth" });
    else if (e.key === "ArrowLeft") scroller.scrollBy({ left: -page, behavior: "smooth" });
    else if (e.key === "Home") scroller.scrollLeft = 0;
    else if (e.key === "End") scroller.scrollLeft = scroller.scrollWidth;
    else return;
    e.preventDefault();
  });

  /* ── Selection and details ── */
  function refLink(ref) {
    const apocrypha = /Maccabees/.test(ref);
    const q = encodeURIComponent(ref.replace(/–/g, "-"));
    return `<a href="https://www.biblegateway.com/passage/?search=${q}&amp;version=${apocrypha ? "RSV" : "KJV"}" target="_blank" rel="noopener">${esc(ref)}</a>`;
  }

  /* Specific people and events first (they get a line on the chart), then the empires and
   * peoples of the wider world at that moment, up to ten in all, in lane order. */
  const isSpecific = (o, it) => duration(o) <= Math.max(120, duration(it) * 2);
  function contemporaries(it) {
    const s = it.start, e = it.end ?? it.start, mid = (s + e) / 2;
    const laneIdx = (o) => LANES.indexOf(LANE_BY_ID[o.lane]);
    const all = ITEMS.filter((o) => o.lane !== it.lane && o.start <= e && (o.end ?? o.start) >= s);
    const near = (o) => Math.abs((o.start + (o.end ?? o.start)) / 2 - mid);
    const specific = all.filter((o) => isSpecific(o, it)).sort((a, b) => a.rank - b.rank || near(a) - near(b)).slice(0, 6);
    const broad = all.filter((o) => o.rank <= 2 && !isSpecific(o, it)).sort((a, b) => a.rank - b.rank || laneIdx(a) - laneIdx(b)).slice(0, 10 - specific.length);
    return [...specific, ...broad].sort((a, b) => laneIdx(a) - laneIdx(b) || a.start - b.start);
  }

  function photoHTML(id) {
    const p = PHOTOS[id];
    if (!p) return "";
    const credit = `${p.by === "Unknown" || p.cap.includes(p.by) ? "" : `${esc(p.by)} · `}${esc(p.lic)} · <a href="${esc(p.page)}" target="_blank" rel="noopener">Wikimedia Commons</a>`;
    return `<figure class="photo"><a href="${esc(p.page)}" target="_blank" rel="noopener"><img src="${esc(p.src)}" alt="${esc(p.cap)}" decoding="async" onload="this.classList.add('loaded')" onerror="this.closest('figure').hidden=true"></a><figcaption>${esc(p.cap)}<small>${credit}</small></figcaption></figure>`;
  }

  /* Family line: parents, children, and the line of descent back to its earliest member. */
  function familyHTML(id) {
    const ps = PARENTS[id] || [], cs = CHILDREN[id] || [];
    if (!ps.length && !cs.length) return "";
    const link = (r) => `<button type="button" data-goto="${r.id}">${esc(ITEM_BY_ID[r.id].title)}</button>${r.note ? ` <small>(${esc(r.note)})</small>` : ""}`;
    const line = [];
    for (let p = ps[0]?.id; p && line.length < 80; p = PARENTS[p]?.[0]?.id) line.unshift(p);
    const shown = line.length > 7 ? [line[0], null, ...line.slice(-5)] : line;
    const chain = line.length > 1 ? `<p class="lineage">${shown.map((p) => (p ? `<button type="button" data-goto="${p}">${esc(ITEM_BY_ID[p].title)}</button>` : "<span>…</span>")).join("<i>›</i>")}<i>›</i><b>${esc(ITEM_BY_ID[id].title)}</b></p>` : "";
    return `<h3>Family line</h3><ul class="family">${ps.length ? `<li><small>${ps.length > 1 ? "Parents" : "Parent"}</small> ${ps.map(link).join(", ")}</li>` : ""}${cs.length ? `<li><small>${cs.length > 1 ? "Children" : "Child"}</small> ${cs.map(link).join(", ")}</li>` : ""}</ul>${chain}`;
  }

  /* Locator map: the Bible lands when the place is in them, otherwise the world. */
  function placeOf(it) {
    const w = it.id in WHERE ? WHERE[it.id] : LANE_WHERE[it.lane];
    return typeof w === "string" ? PLACES[w] : w || null;
  }
  function mapHTML(it) {
    if (ROUTES[it.id]) return routeHTML(it);
    const pl = placeOf(it);
    if (!pl) return "";
    const [lon, lat, name] = pl, R = MAPS.region, W = MAPS.world;
    const near = lon >= R.box[0] && lon <= R.box[1] && lat >= R.box[2] && lat <= R.box[3];
    const m = near ? R : W;
    const pt = (lo, la) => (near ? [(lo - R.box[0]) * R.k * R.s, (R.box[3] - la) * R.s] : [(lo - W.box[0]) * W.s, (W.box[3] - la) * W.s]);
    const [px, py] = pt(lon, lat);
    const vw = near ? 300 : 400, vh = vw * 0.5;
    const vx = clamp(px - vw / 2, 0, m.w - vw), vy = clamp(py - vh / 2, 0, m.h - vh);
    const [jx, jy] = pt(35.23, 31.78);
    const ref = near && Math.hypot(jx - px, jy - py) > 12 ? `<circle class="ref" cx="${jx.toFixed(1)}" cy="${jy.toFixed(1)}" r="2.6"/><text x="${(jx + 5).toFixed(1)}" y="${(jy + 3).toFixed(1)}">Jerusalem</text>` : "";
    return `<figure class="map"><svg viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw} ${vh}" role="img" aria-label="Map showing ${esc(name)}">
      <rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" class="sea"/><path class="land" d="${m.land}"/>
      ${near ? `<path class="lake" d="${R.lakes}"/><path class="river" d="${R.rivers}"/>` : ""}${ref}
      <circle class="halo" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="9"/><circle class="pin" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4"/>
    </svg><figcaption>${icon("map-pin")}${esc(name)}</figcaption></figure>`;
  }

  function showDetails(it, others) {
    const ties = TIES_BY[it.id] || [];
    const lane = LANE_BY_ID[it.lane];
    const entries = byLane[it.lane], index = entries.indexOf(it);
    const people = (participants[it.id] || []).map((id) => ITEM_BY_ID[id]);
    const meanwhile = others.filter((o) => !people.includes(o));
    const d = duration(it);
    detailsBody.innerHTML = `
      <p class="lane-name" style="color:color-mix(in srgb, ${lane.color} 55%, black)">${icon(LANE_ICON[lane.id])}${esc(lane.name)}</p>
      <h2>${esc(it.title)}</h2>
      <p class="date">${fmtRange(it)}${d > 1 && !it.ongoing ? ` · ${d} years` : ""}${it.disputed ? ' · <a href="#date-note">Date disputed</a>' : ""}</p>
      ${photoHTML(it.id)}
      <p>${esc(it.text)}</p>
      ${it.refs.length ? `<div class="refs" aria-label="Scripture">${it.refs.map(refLink).join("")}</div>` : ""}
      ${mapHTML(it)}
      ${ROUTES[it.id] ? '<button class="follow" type="button">Explore this journey →</button>' : ""}
      ${PAGES[it.id] ? `<p class="read-more"><a href="${PAGES[it.id]}">Read more about ${esc(it.title)} →</a></p>` : ""}
      ${people.length ? `<h3>People involved</h3><ul class="participants">${people.map((o) => `<li><button type="button" data-goto="${o.id}">${esc(o.title)}</button></li>`).join("")}</ul>` : ""}
      ${ties.length ? `<h3>Connected across time</h3><ul class="ties">${ties.map((t) => { const o = ITEM_BY_ID[t.id]; return `<li><button type="button" data-goto="${o.id}">${icon("link")}${esc(o.title)}</button> <small>${esc(LANE_BY_ID[o.lane].name)} · ${fmtRange(o)}</small><p>${esc(t.note)}</p></li>`; }).join("")}</ul>` : ""}
      ${familyHTML(it.id)}
      ${it.disputed ? `<div class="disputed-note" id="date-note"><b>Date disputed.</b> ${esc(it.disputed)}</div>` : ""}
      ${meanwhile.length ? `<h3>At the same time</h3><ul>${meanwhile.map((o) =>
        `<li><button type="button" data-goto="${o.id}">${esc(o.title)}</button> <small>${esc(LANE_BY_ID[o.lane].name)} · ${fmtRange(o)}</small></li>`).join("")}</ul>` : ""}
      <nav class="neighbors">${[entries[index - 1], entries[index + 1]].map((o, i) => o ? `<button type="button" data-goto="${o.id}"><small>${i ? "Next →" : "← Previous"}</small>${esc(o.title)}</button>` : "<span></span>").join("")}</nav>`;
    if (details.hidden) { details.classList.remove("enter"); void details.offsetWidth; details.classList.add("enter"); }
    details.hidden = false;
    details.scrollTop = 0;
    document.body.classList.add("details-open");
  }

  function hidePanel() {
    details.hidden = true;
    details.style.removeProperty("--sheet-height");
    document.body.classList.remove("details-open");
  }

  const participants = {
    flood: ["noah"], "call-abram": ["abraham"], "to-egypt": ["jacob", "joseph"],
    exodus: ["moses", "aaron", "miriam"], wilderness: ["moses", "aaron", "joshua", "caleb"],
    conquest: ["joshua", "caleb"], jericho: ["joshua"], nativity: ["mary", "jesus"],
    conversion: ["paul"], "journey-1": ["paul"], "journey-2": ["paul"], "journey-3": ["paul"], "paul-rome": ["paul"],
  };

  function select(id, { center = false, smooth = false, panel = true } = {}) {
    const it = ITEM_BY_ID[id];
    if (!it) return;
    if (id !== selected) resetJourney();
    if (ROUTES[id]) scope = "region";
    cancelAnimationFrame(anim);
    gliding = false;
    selected = id;
    tied = new Set((TIES_BY[id] || []).map((t) => t.id));
    kin = new Set([...(PARENTS[id] || []), ...(CHILDREN[id] || [])].map((r) => r.id));
    const others = contemporaries(it).filter((o) => !tied.has(o.id));
    related = new Set([...others.map((o) => o.id), ...(participants[id] || [])]);
    // Whole empires and eras overlap almost everything, so a line to them says little.
    linked = new Set([...others.filter((o) => isSpecific(o, it)).map((o) => o.id), ...(participants[id] || [])]);
    history.replaceState(null, "", `#${id}`);
    if (hiddenLanes.delete(it.lane)) updateRowsBtn();
    if (panel) showDetails(it, others);
    else hidePanel();
    if (!center && (mode === "map" || x(it.start) < scroller.scrollLeft + scroller.clientWidth - 20)) {
      render();
      if (window.innerWidth <= 700) {
        const el = track.querySelector(`[data-id="${id}"]`);
        const top = el.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
        if (top > scroller.clientHeight * 0.4) scroller.scrollTop += top - RULER_H - 50;
      }
      return;
    }
    const need = it.rank > 1 ? RANK_PPY[it.rank] * 1.3 : ppy;
    const span = (it.end ?? it.start) - it.start;
    const target = clamp(Math.max(need, span ? Math.min((scroller.clientWidth * 0.6) / span, MAX_PPY) : need, ppy), minPpy(), MAX_PPY);
    const at = scroller.clientWidth * (window.innerWidth > 700 && it.end == null ? 0.35 : 0.25);
    // Bring the item's row just under the ruler, above the details sheet on phones.
    const finish = () => {
      fitLanes(true);
      stickLabels();
      const el = track.querySelector(`[data-id="${id}"]`);
      if (el) scroller.scrollTop += el.getBoundingClientRect().top - scroller.getBoundingClientRect().top - RULER_H - 50;
      drawLinks();
    };
    if (smooth) return glide(target, it.start, at, finish);
    ppy = target;
    zoomRange.value = toSlider(ppy);
    track.style.width = `${trackWidth()}px`;
    scroller.scrollLeft = x(it.start) - at;
    render();
    finish();
  }

  function closeDetails() {
    hidePanel();
    resetJourney();
    selected = null;
    related = new Set();
    linked = new Set();
    tied = new Set();
    kin = new Set();
    history.replaceState(null, "", location.pathname + location.search);
    render();
  }

  lanesEl.addEventListener("click", (e) => {
    const hide = e.target.closest("[data-hide]")?.dataset.hide, show = e.target.closest("[data-show]")?.dataset.show;
    if (hide || show) {
      if (hide) hiddenLanes.add(hide);
      else if (show === "*") hiddenLanes.clear();
      else hiddenLanes.delete(show);
      saveLanes(); updateRowsBtn(); render();
      // Keep keyboard users on the strip or row they just changed.
      const id = hide || (show === "*" ? LANES[0].id : show);
      if (e.detail === 0) lanesEl.querySelector(hide ? `[data-show="${id}"]` : `[data-hide="${id}"]`)?.focus({ preventScroll: true });
      return;
    }
    const btn = e.target.closest(".item");
    if (!btn) return;
    const focused = document.activeElement === btn;
    select(btn.dataset.id);
    if (focused) lanesEl.querySelector(`[data-id="${btn.dataset.id}"]`)?.focus({ preventScroll: true });
  });
  erasEl.addEventListener("click", (e) => {
    const era = ERAS.find((r) => r.title === e.target.closest(".era")?.dataset.era);
    if (era) showRange(era.start, era.end);
  });
  detailsBody.addEventListener("click", (e) => {
    if (e.target.closest(".follow")) return startJourney(selected);
    if (e.target.closest('[href="#date-note"]')) { e.preventDefault(); $("#date-note").scrollIntoView({ block: "nearest" }); }
    const btn = e.target.closest("[data-goto]");
    if (btn) select(btn.dataset.goto, { center: true, smooth: true });
  });
  // Pointing at a name in "At the same time" highlights its line and its mark on the chart.
  const hot = (id, on) => track.querySelectorAll(`[data-to="${id}"], .item[data-id="${id}"]`).forEach((el) => el.classList.toggle("hot", on));
  detailsBody.addEventListener("pointerover", (e) => { const b = e.target.closest("[data-goto]"); if (b) hot(b.dataset.goto, true); });
  detailsBody.addEventListener("pointerout", (e) => { const b = e.target.closest("[data-goto]"); if (b) hot(b.dataset.goto, false); });
  $("#details-close").onclick = () => {
    if (mode !== "timeline" && ROUTES[selected]) { hidePanel(); render(); }
    else closeDetails();
  };
  const grip = $("#grip");
  let sheetDrag;
  grip.onpointerdown = (e) => {
    grip.setPointerCapture(e.pointerId);
    sheetDrag = { y: e.clientY, height: details.offsetHeight };
  };
  grip.onpointermove = (e) => {
    if (!sheetDrag) return;
    const dy = sheetDrag.y - e.clientY;
    if (Math.abs(dy) > 5) sheetDrag.moved = true;
    details.style.setProperty("--sheet-height", `${Math.max(90, sheetDrag.height + dy)}px`);
  };
  grip.onpointercancel = () => { sheetDrag = null; };
  grip.onclick = () => {
    if (!sheetDrag?.moved) details.style.setProperty("--sheet-height", details.offsetHeight > innerHeight * .6 ? "44dvh" : "80dvh");
    else if (details.offsetHeight < 110) closeDetails();
    sheetDrag = null;
  };

  /* ── Search and era jump ── */
  const search = $("#search"), results = $("#search-results");
  let hits = [], active = 0;
  search.placeholder = "Search history…";
  function matches(q) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    const score = (it) => {
      const t = it.title.toLowerCase();
      return t === q ? 0 : t.startsWith(q) ? 1 : t.split(/[\s(&;,]+/).some((w) => w.startsWith(q)) ? 2 : t.includes(q) ? 3 : 9;
    };
    return ITEMS.map((it) => [score(it), it]).filter(([s]) => s < 9)
      .sort((a, b) => a[0] - b[0] || a[1].rank - b[1].rank || a[1].start - b[1].start)
      .slice(0, 8).map(([, it]) => it);
  }
  function showResults() {
    hits = matches(search.value);
    active = 0;
    results.hidden = !search.value.trim();
    search.setAttribute("aria-expanded", !results.hidden);
    if (hits.length) search.setAttribute("aria-activedescendant", "hit-0"); else search.removeAttribute("aria-activedescendant");
    results.innerHTML = hits.length
      ? hits.map((it, i) => `<li role="option" id="hit-${i}" data-id="${it.id}" aria-selected="${i === active}"><b>${esc(it.title)}</b><small>${esc(LANE_BY_ID[it.lane].name)} · ${fmtRange(it)}</small></li>`).join("")
      : `<li class="empty">No matches</li>`;
  }
  function choose(id) {
    if (!id) return;
    results.hidden = true;
    search.value = "";
    search.blur();
    select(id, { center: true, smooth: true });
  }
  $(".search-key").textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K";
  search.addEventListener("input", showResults);
  search.addEventListener("focus", () => { if (search.value) showResults(); });
  search.addEventListener("blur", () => setTimeout(() => { results.hidden = true; search.setAttribute("aria-expanded", "false"); }, 150));
  search.addEventListener("keydown", (e) => {
    if (e.key === "Enter") choose(hits[active]?.id);
    else if (e.key === "Escape") { search.value = ""; results.hidden = true; search.setAttribute("aria-expanded", "false"); }
    else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      active = clamp(active + (e.key === "ArrowDown" ? 1 : -1), 0, hits.length - 1);
      [...results.children].forEach((li, i) => li.setAttribute("aria-selected", i === active));
      search.setAttribute("aria-activedescendant", `hit-${active}`);
    }
  });
  results.addEventListener("pointerdown", (e) => { e.preventDefault(); choose(e.target.closest("[data-id]")?.dataset.id); });

  const eraSelect = $("#era-select");
  eraSelect.innerHTML += ERAS.map((e, i) => `<option value="${i}">${esc(e.title)}</option>`).join("");
  eraSelect.onchange = () => {
    if (eraSelect.value === "all") showRange(RANGE.start, RANGE.end);
    const era = ERAS[eraSelect.value];
    if (era) showRange(era.start, era.end);
    eraSelect.value = "";
  };

  const eraSlug = (e) => e.title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const chapters = $("#chapters");
  chapters.innerHTML = ERAS.map((e, i) => `<button type="button" data-index="${i}" style="--era:${e.color}">
    <svg aria-hidden="true" viewBox="0 0 240 80"><use href="eras.svg#${eraSlug(e)}"/></svg>
    <span>${esc(e.title)}</span><small>${fmtRange(e)}</small></button>`).join("");
  chapters.onclick = (event) => {
    const era = ERAS[event.target.closest("button")?.dataset.index];
    if (era) showRange(era.start, era.end);
  };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  for (const [selector, dir] of [["#earlier", -1], ["#later", 1]]) {
    $(selector).onclick = () => chapters.scrollBy({ left: dir * chapters.clientWidth * .85, behavior: reduced.matches ? "instant" : "smooth" });
  }
  function chapterArrows() {
    $("#earlier").disabled = chapters.scrollLeft < 1;
    $("#later").disabled = chapters.scrollLeft + chapters.clientWidth >= chapters.scrollWidth - 1;
  }
  chapters.onscroll = chapterArrows;
  new ResizeObserver(chapterArrows).observe(chapters);
  $("#suggestions").innerHTML = `<h2>Explore the chart</h2><div>` + ["flood", "abraham", "moses", "jesus"].map((id) => {
    const it = ITEM_BY_ID[id], era = ERAS.find((e) => e.start <= it.start && e.end > it.start);
    return `<button type="button" data-goto="${id}" style="--era:${era.color}"><svg aria-hidden="true" viewBox="0 0 240 80"><use href="eras.svg#${eraSlug(era)}"/></svg>${esc(it.title)}<small>${fmtRange(it)}</small></button>`;
  }).join("") + `</div>`;
  $("#suggestions").onclick = (e) => {
    const id = e.target.closest("button")?.dataset.goto;
    if (id) select(id, { center: true, smooth: true });
  };
  lanesEl.addEventListener("pointerover", (e) => {
    const it = ITEM_BY_ID[e.target.closest(".item")?.dataset.id];
    if (!it || e.pointerType !== "mouse" || drag) return;
    const ids = new Set([...contemporaries(it).map((o) => o.id), ...(participants[it.id] || [])]);
    lanesEl.querySelectorAll(".item").forEach((el) => el.classList.toggle("peer", ids.has(el.dataset.id)));
  });
  lanesEl.addEventListener("pointerout", (e) => {
    if (e.target.closest(".item")) lanesEl.querySelectorAll(".peer").forEach((el) => el.classList.remove("peer"));
  });
  $("#about-btn").onclick = () => $("#about").showModal();

  /* ── Overview strip: the whole timeline, with a box for what is on screen ── */
  const ov = $("#overview");
  ov.setAttribute("aria-valuemin", RANGE.start);
  ov.setAttribute("aria-valuemax", RANGE.end);
  const ovWin = ov.querySelector(".ov-window"), ovMarks = ov.querySelector(".ov-marks");
  const pct = (y) => `${(((y - RANGE.start) / SPAN) * 100).toFixed(3)}%`;
  ov.querySelector(".ov-eras").innerHTML = ITEMS.filter((it) => it.rank === 1).map((it) =>
    `<span style="left:${pct(it.start)};top:${LANES.indexOf(LANE_BY_ID[it.lane]) * 1.2}px;width:${duration(it) / SPAN * 100}%;background:${LANE_BY_ID[it.lane].color}"></span>`).join("");
  ov.querySelector(".ov-ticks").innerHTML = [-4000, -3000, -2000, -1000, 1, 1000]
    .map((y) => `<span class="${y % 2000 ? "minor" : ""}" style="left:${pct(y)}">${y === 1 ? "BC | AD" : fmtYear(y)}</span>`).join("") +
    `<span class="today">Today</span>`;
  function updateOverview() {
    const a = clamp(yearAt(scroller.scrollLeft), RANGE.start, RANGE.end), b = clamp(yearAt(scroller.scrollLeft + scroller.clientWidth), RANGE.start, RANGE.end);
    if (!gliding) {
      const focus = selected && ITEM_BY_ID[selected].start;
      const year = focus !== null && a <= focus && focus <= b ? focus : (a + b) / 2;
      const index = b - a > 3000 && !selected ? -1 : ERAS.findIndex((e) => year >= e.start && year < e.end);
      if (chapters.dataset.current !== String(index)) {
        chapters.dataset.current = index;
        chapters.querySelector("[aria-current]")?.removeAttribute("aria-current");
        const active = chapters.children[index];
        active?.setAttribute("aria-current", "true");
        if (active) active.scrollIntoView({ block: "nearest", inline: "center", behavior: reduced.matches ? "instant" : "smooth" });
        else chapters.scrollLeft = 0;
      }
    }
    ovWin.style.left = `calc(16px + (100% - 32px) * ${((a - RANGE.start) / SPAN).toFixed(5)})`;
    ovWin.style.width = `max(6px, calc((100% - 32px) * ${((b - a) / SPAN).toFixed(5)}))`;
    ov.setAttribute("aria-valuenow", Math.round((a + b) / 2));
    ov.setAttribute("aria-valuetext", `${fmtYear(a)} to ${fmtYear(b)}`);
    const key = selected ? selected + [...tied].join() + [...kin].join() : "";
    if (ovMarks.dataset.key === key) return;
    ovMarks.dataset.key = key;
    ovMarks.innerHTML = selected ? [selected, ...kin, ...tied].map((id, i) => `<i class="${!i ? "" : kin.has(id) ? "kin" : "tie"}" style="left:${pct(ITEM_BY_ID[id].start)}" title="${esc(ITEM_BY_ID[id].title)}"></i>`).join("") : "";
  }
  let ovDrag = null;
  const ovYear = (e) => { const r = ov.getBoundingClientRect(); return RANGE.start + clamp((e.clientX - r.left - 16) / (r.width - 32), 0, 1) * SPAN; };
  const ovGo = (year) => { scroller.scrollLeft = x(year) - scroller.clientWidth / 2; };
  ov.addEventListener("pointerdown", (e) => {
    const r = ovWin.getBoundingClientRect(), mid = yearAt(scroller.scrollLeft + scroller.clientWidth / 2);
    ovDrag = { off: e.clientX >= r.left - 4 && e.clientX <= r.right + 4 ? ovYear(e) - mid : 0 };
    ov.setPointerCapture(e.pointerId);
    ov.classList.add("dragging");
    ovGo(ovYear(e) - ovDrag.off);
    e.preventDefault();
  });
  ov.addEventListener("pointermove", (e) => { if (ovDrag) ovGo(ovYear(e) - ovDrag.off); });
  const ovEnd = () => { ovDrag = null; ov.classList.remove("dragging"); };
  ov.addEventListener("pointerup", ovEnd);
  ov.addEventListener("pointercancel", ovEnd);
  ov.addEventListener("keydown", (e) => {
    const step = (scroller.clientWidth / 2) * (e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0);
    if (step) { scroller.scrollBy({ left: step, behavior: "smooth" }); e.preventDefault(); }
  });

  /* ── Rows: choose which lanes the chart shows ── */
  const PRESETS = {
    all: [],
    bible: LANES.map((l) => l.id).filter((id) => !["events", "people", "books", "israel", "judah", "neighbors", "church"].includes(id)),
    empires: LANES.map((l) => l.id).filter((id) => !["events", "people", "books", "israel", "judah", "neighbors", "egypt", "assyria", "babylon", "persia", "greece", "rome", "church"].includes(id)),
  };
  const rowsBtn = $("#rows-btn"), rowList = $("#row-list");
  function updateRowsBtn() {
    rowsBtn.querySelector("span").textContent = hiddenLanes.size ? `Rows · ${LANES.length - hiddenLanes.size}` : "Rows";
    rowsBtn.classList.toggle("on", hiddenLanes.size > 0);
  }
  function drawRowList() {
    rowList.innerHTML = LANES.map((l) => `<label style="--c:${l.color}"><input type="checkbox" value="${l.id}" ${hiddenLanes.has(l.id) ? "" : "checked"}>${icon(LANE_ICON[l.id])}<span>${esc(l.name)}</span></label>`).join("");
  }
  function applyLanes() { saveLanes(); updateRowsBtn(); drawRowList(); render(); }
  rowList.addEventListener("change", (e) => {
    if (e.target.checked) hiddenLanes.delete(e.target.value); else hiddenLanes.add(e.target.value);
    saveLanes(); updateRowsBtn(); render();
  });
  $("#rows").querySelector(".presets").addEventListener("click", (e) => {
    const p = e.target.closest("[data-preset]")?.dataset.preset;
    if (p) { hiddenLanes = new Set(PRESETS[p]); applyLanes(); }
  });
  rowsBtn.insertAdjacentHTML("afterbegin", icon("layers"));
  rowsBtn.onclick = () => { drawRowList(); $("#rows").showModal(); };
  updateRowsBtn();

  /* ── Guided tours ── */
  const tourEl = $("#tour");
  let tour = null;
  $("#tours-btn").insertAdjacentHTML("afterbegin", icon("play"));
  $("#tour-prev").innerHTML = icon("chevron-left");
  $("#tour-next").innerHTML = `<span>Next</span>${icon("chevron-right")}`;
  $("#tour-list").innerHTML = TOURS.map((t) => `<button type="button" data-tour="${t.id}"><b>${esc(t.title)}</b><small>${esc(t.blurb)}</small></button>`).join("");
  $("#tour-list").addEventListener("click", (e) => {
    const t = TOURS.find((t) => t.id === e.target.closest("[data-tour]")?.dataset.tour);
    if (!t) return;
    $("#tours").close();
    tour = { t, i: 0 };
    showStop();
  });
  $("#tours-btn").onclick = () => $("#tours").showModal();
  function showStop() {
    if (mode !== "timeline") setView("timeline");
    const { t, i } = tour, [id, caption] = t.stops[i], it = ITEM_BY_ID[id];
    tourEl.querySelector(".tour-step").textContent = `${t.title} · ${i + 1} of ${t.stops.length}`;
    tourEl.querySelector(".tour-title").textContent = `${it.title}, ${fmtRange(it)}`;
    tourEl.querySelector(".tour-caption").textContent = caption;
    $("#tour-prev").disabled = i === 0;
    $("#tour-next").querySelector("span").textContent = i === t.stops.length - 1 ? "Finish" : "Next";
    tourEl.hidden = false;
    document.body.classList.add("touring");
    // On phones the caption card takes the place of the details sheet.
    select(id, { center: true, smooth: true, panel: window.innerWidth > 700 });
  }
  function endTour() { tour = null; tourEl.hidden = true; document.body.classList.remove("touring"); }
  $("#tour-prev").onclick = () => { if (tour.i > 0) { tour.i--; showStop(); } };
  $("#tour-next").onclick = () => { if (tour.i < tour.t.stops.length - 1) { tour.i++; showStop(); } else endTour(); };
  $("#tour-more").onclick = () => select(tour.t.stops[tour.i][0]);
  $("#tour-close").onclick = endTour;
  // Escape closes the details panel first, then the tour. Arrows step the tour unless a control uses them.
  document.addEventListener("keydown", (e) => {
    if (e.defaultPrevented || document.querySelector("dialog[open]")) return;
    // ⌘K / Ctrl+K from anywhere, or "/" when not typing, jumps to search.
    const typing = e.target.closest("input, select, textarea, [contenteditable]");
    if (((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === "k") || (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey)) {
      e.preventDefault();
      search.focus();
      search.select();
      return;
    }
    if (e.key.toLowerCase() === "m" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) return setView(mode === "timeline" ? "map" : "timeline");
    if (e.key === "Escape") {
      if (e.target === search) return;
      if (!details.hidden) closeDetails();
      else if (tour) endTour();
      else if (selected) closeDetails();
    } else if (tour && (e.key === "ArrowRight" || e.key === "ArrowLeft") && !e.target.closest("input, select, #scroller, #overview")) {
      $(e.key === "ArrowRight" ? "#tour-next" : "#tour-prev").click();
    }
  });

  // The details panel sits just under the header, whose height changes as it wraps.
  const placeDetails = () => document.documentElement.style.setProperty("--head-h", `${$(".masthead").offsetHeight}px`);
  window.addEventListener("resize", () => {
    if (mode === "split" && innerWidth <= 700) setView("map");
    else setZoom(ppy);
  });
  new ResizeObserver(placeDetails).observe($(".masthead"));
  placeDetails();

  /* ── Maps: route lines for journeys, and the map panel of the years on screen ── */
  const RM = MAPS.region, WM = MAPS.world;
  const inRegion = ([lo, la]) => lo >= RM.box[0] && lo <= RM.box[1] && la >= RM.box[2] && la <= RM.box[3];
  const proj = (m, [lo, la]) => (m === RM ? [(lo - RM.box[0]) * RM.k * RM.s, (RM.box[3] - la) * RM.s] : [(lo - WM.box[0]) * WM.s, (WM.box[3] - la) * WM.s]);
  const stopOf = (s) => (typeof s === "string" ? PLACES[s] : s);
  const landSVG = (m) => `<path class="land" d="${m.land}"/>${m === RM ? `<path class="lake" d="${RM.lakes}"/><path class="river" d="${RM.rivers}"/>` : ""}`;
  const n1 = (v) => v.toFixed(1);
  /* A label goes right of its point, or left if that is taken, or nowhere. `taken` collects boxes across calls. */
  let view = null; // the map's viewBox, so labels stay inside it
  function labelAt([x, y], text, f, taken, cls) {
    const gap = f;
    const w = (textW(text, "600 100px Inter, sans-serif") / 100 + .22) * f, h = f * 1.3;
    for (const [lx, ly, anchor] of [[x + gap, y, "start"], [x - gap, y, "end"], [x, y - gap - h / 2, "middle"], [x, y + gap + h / 2, "middle"]]) {
      const box = [anchor === "start" ? lx : anchor === "end" ? lx - w : lx - w / 2, ly - h / 2, w, h];
      if (view && (box[0] < view[0] || box[0] + box[2] > view[0] + view[2] || box[1] < view[1] || box[1] + box[3] > view[1] + view[3])) continue;
      if (taken.some((t) => box[0] < t[0] + t[2] && t[0] < box[0] + box[2] && box[1] < t[1] + t[3] && t[1] < box[1] + box[3])) continue;
      taken.push(box);
      return `<text class="${cls}" x="${n1(lx)}" y="${n1(ly + f * 0.35)}" text-anchor="${anchor}" style="font-size:${n1(f)}px">${esc(text)}</text>`;
    }
    return "";
  }
  /* Lines, arrowheads, stops, and labels for one journey, sized for a view vw units wide. */
  function routeLayer(r, m, vw, f = vw / 30) {
    const sw = f / 5, dot = f / 4;
    let out = "";
    for (const p of r.paths) {
      const xy = p.map((s) => proj(m, stopOf(s)));
      const [px, py] = xy[xy.length - 2], [qx, qy] = xy[xy.length - 1], ang = Math.atan2(qy - py, qx - px), L = sw * 4.5;
      const head = [[qx, qy], [qx - L * Math.cos(ang - 0.45), qy - L * Math.sin(ang - 0.45)], [qx - L * Math.cos(ang + 0.45), qy - L * Math.sin(ang + 0.45)]];
      out += `<polyline class="route strong" pathLength="1" points="${xy.map(([x, y]) => `${n1(x)},${n1(y)}`).join(" ")}" stroke-width="${sw}"/>`;
      out += `<path class="arrowhead strong" d="M${head.map(([x, y]) => `${n1(x)} ${n1(y)}`).join("L")}Z"/>`;
    }
    // Each named stop once; the start and the ends first, so they keep their labels.
    const stops = new Map();
    r.paths.forEach((p) => p.forEach((s, i) => {
      const st = stopOf(s), end = i === p.length - 1 || (i === 0 && !r.rays);
      if (!stops.has(st[2])) stops.set(st[2], { xy: proj(m, st), end, start: i === 0 });
      else if (end) stops.get(st[2]).end = true;
    }));
    const list = [...stops].sort((a, b) => b[1].end - a[1].end);
    const taken = list.map(([, {xy: [x, y]}]) => [x - f * .7, y - f * .7, f * 1.4, f * 1.4]);
    for (const [, s] of list) out += `<circle class="stop${s.start ? " start" : ""}" cx="${n1(s.xy[0])}" cy="${n1(s.xy[1])}" r="${n1(s.start ? dot * 1.5 : dot)}"/>`;
    for (const [name, s] of list) out += labelAt(s.xy, name, s.end ? f : f * .92, taken, s.end ? "stop-label end" : "stop-label");
    return out;
  }
  function routeHTML(it) {
    const r = ROUTES[it.id], all = r.paths.flat().map((s) => proj(RM, stopOf(s)));
    const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    let w = Math.max(x1 - x0, 26) * 1.45, h = Math.max(y1 - y0, 17) * 1.45;
    if (w / h < 1.5) w = h * 1.5; else h = w / 1.5;
    const vx = (x0 + x1) / 2 - w / 2, vy = (y0 + y1) / 2 - h / 2;
    view = [vx, vy, w, h];
    return `<figure class="map route-map"><svg viewBox="${n1(vx)} ${n1(vy)} ${n1(w)} ${n1(h)}" role="img" aria-label="Map of ${esc(r.title)}">
      <rect x="${n1(vx)}" y="${n1(vy)}" width="${n1(w)}" height="${n1(h)}" class="sea"/>${landSVG(RM)}${routeLayer(r, RM, w)}
    </svg><figcaption>${icon("map")}<b>${esc(r.title)}</b></figcaption><p class="route-note">${esc(r.note)}</p></figure>`;
  }

  const atlas = $("#atlas"), atlasSvg = atlas.querySelector("svg");
  const journeys = $("#journeys"), play = $("#play"), kingdoms = $("#kingdoms");
  const SCOPES = {
    holy: { m: RM, box: [206.3, 143, 58.7, 44] },
    region: { m: RM, box: [0, 5, RM.w, RM.w * 0.75] },
    world: { m: WM, box: [0, 0, WM.w, WM.h] },
  };
  let mode = "timeline", scope = "region", atlasKey = "";
  try {
    const saved = localStorage.getItem("atlas");
    if (saved === "split" || saved === "map") mode = saved;
    if (Object.hasOwn(SCOPES, localStorage.getItem("atlasScope"))) scope = localStorage.getItem("atlasScope");
  } catch {}
  let baseKey = "";
  function drawAtlasBase(m = SCOPES[scope].m, box = SCOPES[scope].box) {
    const k = box.map(n1).join(" ");
    atlas.querySelectorAll("[data-scope]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.scope === scope));
    if (k === baseKey) return;
    baseKey = k;
    atlasSvg.setAttribute("viewBox", k);
    atlasSvg.innerHTML = `<rect class="sea" width="${m.w}" height="${m.h}"/>${landSVG(m)}<g class="terrain"></g><g class="dyn"></g>`;
    atlasKey = "";
  }
  /* A selected journey gets the map fitted to it, at the panel's shape, never closer than the Holy Land view. */
  function routeBox(r, aspect) {
    const all = r.paths.flat().map((s) => proj(RM, stopOf(s))), xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    let w = Math.max((x1 - x0) * 1.5, SCOPES.holy.box[2]), h = Math.max((y1 - y0) * 1.35, w / aspect);
    w = Math.max(w, h * aspect);
    return [(x0 + x1) / 2 - w / 2, (y0 + y1) / 2 - h / 2, w, w / aspect];
  }
  function setScope(s) {
    scope = s;
    try { localStorage.setItem("atlasScope", s); } catch {}
    updateAtlas();
  }
  function updateAtlas() {
    if (mode === "timeline" || gliding) return;
    const a = Math.max(RANGE.start, yearAt(scroller.scrollLeft)), b = Math.min(RANGE.end, yearAt(scroller.scrollLeft + scroller.clientWidth));
    atlas.querySelector(".atlas-years").textContent = `${fmtYear(a)} – ${b >= NOW ? "today" : fmtYear(b)}`;
    const rank = maxRank();
    const items = ITEMS.filter((it) => (it.rank <= rank || it.id === selected) && !hiddenLanes.has(it.lane) && it.start <= b && (it.end ?? it.start) >= a && placeOf(it));
    const route = ROUTES[selected];
    if (!route && scope === "region" && items.length && !items.some((it) => inRegion(placeOf(it))) && !baseKey) scope = "world";
    const sc = SCOPES[scope];
    const m = sc.m, box = route && scope === "region" ? routeBox(route, innerWidth <= 700 ? 1 : 1.45) : sc.box;
    drawAtlasBase(m, box);
    const focus = ITEM_BY_ID[selected]?.start;
    const year = Math.round(focus >= a && focus <= b ? focus : (a + b) / 2);
    const layerYear = kingdoms.checked && m === RM && !route ? year : null;
    $("#snapshot").textContent = layerYear === null ? "" : year >= -931 && year < -332 ? `Approximate · ${fmtYear(year)}` : "Available 931–333 BC";
    const phase = layerYear === null ? null : [-931,-911,-732,-722,-626,-612,-605,-586,-539,-525,-404,-343,-332].findLast((y) => y <= layerYear);
    const key = `${baseKey}|${selected}|${phase}|${atlasSvg.clientWidth}|${route ? "" : items.map((i) => i.id).join()}`;
    if (key === atlasKey) return;
    atlasKey = key;
    const [vx, vy, vw, vh] = box;
    const f = vw / clamp(atlasSvg.clientWidth / 14, 28, 49);
    view = box;
    $(".layers").hidden = m !== RM || !!route;
    atlasSvg.querySelector(".terrain").innerHTML = geography(m, layerYear, vw);
    journeys.value = route ? selected : "";
    $("#route-details").hidden = play.hidden = $("#itinerary").hidden = !route;
    $(".atlas-foot").hidden = !!route;
    if (route) {
      $("#itinerary .route-note").textContent = route.note;
      atlasSvg.querySelector(".dyn").innerHTML = routeLayer(route, m, vw, f) + '<g class="progress"></g>';
      drawStop();
      return;
    }
    const fits = (pl) => { const [x, y] = proj(m, pl); return (m !== RM || inRegion(pl)) && x >= vx && x <= vx + vw && y >= vy && y <= vy + vh; };
    // Pins that would sit within a few pixels of each other share one, led by the most important item.
    const order = [...items].sort((p, q) => (q.id === selected) - (p.id === selected) || p.rank - q.rank || p.start - q.start);
    const near = f * 1.7, clusters = [];
    let away = 0;
    for (const it of order) {
      const pl = placeOf(it);
      if (!fits(pl)) { away++; continue; }
      const p = proj(m, pl), c = clusters.find((c) => Math.hypot(c.p[0] - p[0], c.p[1] - p[1]) < near);
      if (c) { c.items.push(it); c.places.push(pl[2]); } else clusters.push({ p, places: [pl[2]], items: [it] });
    }
    // A shared pin is named for the place most of its items share.
    for (const c of clusters) c.place = c.places.sort((u, v) => c.places.filter((q) => q === v).length - c.places.filter((q) => q === u).length)[0];
    const taken = clusters.map(({p: [x, y]}) => [x - .8 * f, y - .8 * f, 1.6 * f, 1.6 * f]);
    for (const el of atlasSvg.querySelectorAll(".terrain text")) {
      const { x, y, width, height } = el.getBBox();
      const shift = [0, -height, height, -2 * height, 2 * height].find((dy) =>
        !taken.some(([tx, ty, tw, th]) => x < tx + tw && x + width > tx && y + dy < ty + th && y + dy + height > ty));
      const leader = el.previousElementSibling;
      if (shift == null) {
        if (leader?.matches("line")) leader.remove();
        el.remove();
        continue;
      }
      if (leader?.matches("line")) leader.setAttribute("y2", +leader.getAttribute("y2") + shift);
      el.setAttribute("transform", `translate(0 ${shift})`);
      taken.push([x, y + shift, width, height]);
    }
    const pins = clusters.map((c, i) => {
      const top = c.items[0], n = c.items.length, sel = c.items.some((it) => it.id === selected);
      const r = f * (n > 1 ? .76 : .62), [x, y] = c.p;
      // One item shows its name; a crowded place shows the place and a count.
      const one = top.title.length > 24 ? `${top.title.slice(0, 22)}…` : top.title, place = c.place.replace(/ \(.*\)$/, "");
      const text = sel && n > 1 ? `${ITEM_BY_ID[selected].title.slice(0, 24)} · ${place}` : n > 1 ? `${place} · ${n}` : one;
      const label = i < 12 || sel ? labelAt(c.p, text, sel ? f * 1.1 : f, taken, sel ? "pin-label sel" : "pin-label") : "";
      const symbol = n > 1 ? "layers" : POINT_ICON[top.id] || LANE_ICON[top.lane] || "map-pin";
      return `<g class="pin${sel ? " sel" : ""}" role="button" tabindex="0" data-pins="${c.items.map((it) => it.id).join(" ")}" style="--c:${LANE_BY_ID[top.lane].color}">
        <title>${esc(c.place)}: ${esc(c.items.map((it) => it.title).join(", "))}</title>
        ${sel ? `<circle class="halo" cx="${n1(x)}" cy="${n1(y)}" r="${n1(r * 2.4)}"/>` : ""}<circle class="dot" cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}"/>
        <g transform="translate(${x - r * .64} ${y - r * .64}) scale(${r * 1.28 / 24})" fill="none" stroke="white" stroke-width="2.2">${ICONS[symbol]}</g>${label}</g>`;
    });
    // The selected pin draws last, on top.
    atlasSvg.querySelector(".dyn").innerHTML = pins.slice(1).join("") + (pins[0] || "");
    const foot = atlas.querySelector(".atlas-foot");
    foot.innerHTML = `${clusters.length ? `${items.length - away} ${items.length - away === 1 ? "item" : "items"} on this map` : "Nothing on this map in these years"}${away && scope !== "world" ? ` · <button type="button" data-scope="world">${away} more elsewhere in the world</button>` : ""}`;
  }
  kingdoms.onchange = () => {
    if (kingdoms.checked) {
      const year = selected ? ITEM_BY_ID[selected].start : yearAt(scroller.scrollLeft + scroller.clientWidth / 2);
      if (year < -931 || year >= -332) return showRange(-931, -586);
    }
    updateAtlas();
  };
  atlasSvg.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.target.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    }
  };
  atlas.addEventListener("click", (e) => {
    const s = e.target.closest("[data-scope]")?.dataset.scope;
    if (s) {
      if (ROUTES[selected]) closeDetails();
      return setScope(s);
    }
    const ids = e.target.closest("[data-pins]")?.dataset.pins.split(" ");
    // Tapping a shared pin again steps through the items at that place.
    if (ids) select(ids.includes(selected) ? ids[(ids.indexOf(selected) + 1) % ids.length] : ids[0], { center: true, smooth: true });
  });
  let step = 0, timer = 0;
  function pause() {
    clearInterval(timer);
    timer = 0;
    play.textContent = "Play";
  }
  function resetJourney() { pause(); step = 0; }
  function drawStop() {
    const route = ROUTES[selected];
    const stops = route.paths.flatMap((path, i) => i && (route.rays || stopOf(path[0])[2] === stopOf(route.paths[i - 1].at(-1))[2]) ? path.slice(1) : path);
    const stop = stopOf(stops[step]);
    const [px, py] = proj(RM, stop), size = atlasSvg.viewBox.baseVal.width * .76 / clamp(atlasSvg.clientWidth / 14, 28, 49);
    $(".progress").innerHTML = `<circle cx="${px}" cy="${py}" r="${size}"/><text x="${px}" y="${py}" dy=".35em" text-anchor="middle" style="font-size:${size * 1.22}px">${step + 1}</text>`;
    $(".steps strong").textContent = `${step + 1} / ${stops.length} · ${stop[2]}`;
    // Only the endpoints of a dated span have dates. Don't invent years for campsites.
    const it = ITEM_BY_ID[selected];
    if (it.end && !gliding && (step === stops.length - 1 || step === 0)) {
      const year = step === stops.length - 1 ? it.end : it.start;
      syncLine.style.left = `${x(year)}px`;
      scroller.scrollTo({ left: x(year) - scroller.clientWidth / 2, behavior: reduced.matches ? "instant" : "smooth" });
    }
    $("#back").disabled = step === 0;
    $("#forward").disabled = step === stops.length - 1;
    if ($("#forward").disabled) { pause(); play.textContent = "Replay"; }
  }
  $("#back").onclick = () => { pause(); step--; drawStop(); };
  $("#forward").onclick = () => { pause(); step++; drawStop(); };
  play.onclick = () => {
    if (timer) return pause();
    if ($("#forward").disabled) { step = 0; drawStop(); }
    play.textContent = "Pause";
    timer = setInterval(() => { step++; drawStop(); }, 2100);
  };
  $("#route-details").onclick = () => { pause(); select(selected); };
  journeys.innerHTML = '<option value="">Explore journeys</option>' + Object.entries(ROUTES).sort(([a], [b]) => ITEM_BY_ID[a].start - ITEM_BY_ID[b].start).map(([id, r]) => `<option value="${id}">${esc(r.title)}</option>`).join("");
  journeys.onchange = () => journeys.value ? startJourney(journeys.value) : closeDetails();
  function startJourney(id) {
    if (tour) endTour();
    resetJourney();
    atlasKey = "";
    hidePanel();
    setScope("region");
    if (mode === "timeline") setView(innerWidth > 700 ? "split" : "map");
    const it = ITEM_BY_ID[id];
    select(id, { panel: false });
    glide((scroller.clientWidth - PAD * 2) / Math.max(90, duration(it) * 1.5), it.start + duration(it) / 2, scroller.clientWidth / 2, () => {
      const el = lanesEl.querySelector(`[data-id="${id}"]`);
      if (el) scroller.scrollTop = el.parentElement.offsetTop - RULER_H;
    });
  }
  function setView(next) {
    cancelAnimationFrame(anim);
    gliding = false;
    const center = yearAt(scroller.scrollLeft + scroller.clientWidth / 2), oldMin = minPpy();
    mode = next === "split" && innerWidth <= 700 ? "map" : next;
    pause();
    if (mode !== "timeline") hidePanel();
    try { localStorage.setItem("atlas", mode); } catch {}
    atlas.hidden = mode === "timeline";
    document.body.dataset.mode = mode;
    document.querySelectorAll("[data-view]").forEach((btn) => btn.setAttribute("aria-pressed", btn.dataset.view === mode));
    atlasKey = "";
    ppy = clamp(ppy * minPpy() / oldMin, minPpy(), MAX_PPY);
    track.style.width = `${trackWidth()}px`;
    scroller.scrollLeft = x(center) - scroller.clientWidth / 2;
    render();
    zoomRange.value = toSlider(ppy);
  }
  $(".modes").onclick = (e) => { const next = e.target.closest("button")?.dataset.view; if (next) setView(next); };

  /* ── Start ── */
  ppy = window.innerWidth <= 700 ? (scroller.clientWidth - PAD * 2) / 950 : minPpy();
  setView(mode);
  // "#hezekiah" opens an item; "#era-divided-kingdom" shows an era (links from the article pages).
  const openHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const era = ERAS.find((e) => `era-${eraSlug(e)}` === id);
    if (era) showRange(era.start, Math.min(era.end, RANGE.end));
    else if (Object.hasOwn(ITEM_BY_ID, id) && id !== selected) select(id, { center: true });
  };
  openHash();
  window.addEventListener("hashchange", openHash);
  document.fonts?.ready.then(() => { widths.clear(); render(); placeDetails(); });
})();
