(() => {
  const atlas = document.querySelector('[data-atlas]');
  if (!atlas) return;
  const {pins, lines, labels, search} = JSON.parse(atlas.dataset.atlas);
  const region = MAPS.region;
  const colors = ['#b33d12', '#136565', '#70459b', '#815507'];
  const project = ([lon, lat]) => [(lon - region.box[0]) * region.k * region.s, (region.box[3] - lat) * region.s];
  atlas.innerHTML = `
    ${search ? '<input type="search" placeholder="Try Ephesus, Iraq, or Galilee" aria-label="Search the map by ancient name or modern location">' : ''}
    <div class="atlas-layers"></div>
    <svg role="img" aria-label="Map of selected locations, north up">
      <g class="atlas-base"><path fill="#f4edda" d="${region.land}"/><path fill="#c6dfe5" d="${region.lakes}"/>
      <path fill="none" stroke="#82b2bf" vector-effect="non-scaling-stroke" d="${region.rivers}"/></g>
      <g class="atlas-marks"></g>
    </svg>
    <div class="atlas-bar"><select aria-label="Highlight a place"></select>
      <button type="button" aria-label="Zoom out">−</button><button type="button" aria-label="Zoom in">+</button><button type="button">Fit</button>
    </div><div class="atlas-caption" role="status"></div>
    <small>North ↑ · Approximate locations${lines.length ? ' · Dashes connect landmarks, not exact paths' : ''} · Natural Earth outlines</small>`;
  atlas.hidden = false;
  const svg = atlas.querySelector('svg');
  const base = svg.querySelector('.atlas-base');
  const marks = svg.querySelector('.atlas-marks');
  const select = atlas.querySelector('select');
  const caption = atlas.querySelector('.atlas-caption');
  const [minus, plus, fit] = atlas.querySelectorAll('.atlas-bar button');
  const input = atlas.querySelector('input');
  let layer = -1, zoom = 1, visible = pins;
  const buttons = labels.length ? ['All', ...labels].map((label, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.style.borderBottomColor = colors[i - 1] || '#232724';
    button.onclick = () => { layer = i - 1; filter(); };
    atlas.querySelector('.atlas-layers').append(button);
    return button;
  }) : [];

  function mark(tag, attrs) {
    const el = document.createElementNS(svg.namespaceURI, tag);
    for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
    marks.append(el);
    return el;
  }

  function draw() {
    const w = svg.clientWidth, h = svg.clientHeight;
    if (!w || !h) return;
    const active = visible[select.selectedIndex];
    const points = visible.length ? visible : pins;
    const coords = points.map(p => project(p.point));
    const xs = coords.map(p => p[0]), ys = coords.map(p => p[1]);
    const width = Math.max(...xs) - Math.min(...xs), height = Math.max(...ys) - Math.min(...ys);
    const scale = zoom * Math.min((w - 64) / Math.max(width, .2), (h - 64) / Math.max(height, .15), visible.length === 1 ? 20 : Infinity);
    const [cx, cy] = zoom !== 1 && active ? project(active.point) : [Math.min(...xs) + width/2, Math.min(...ys) + height/2];
    const dx = w/2 - cx*scale, dy = h/2 - cy*scale;
    const screen = point => {
      const [x, y] = project(point);
      return [x*scale + dx, y*scale + dy];
    };
    base.setAttribute('transform', `translate(${dx} ${dy}) scale(${scale})`);
    marks.replaceChildren();
    lines.forEach((line, i) => {
      if (layer !== -1 && layer !== i) return;
      mark('polyline', {points: line.map(screen).join(' '), fill: 'none', stroke: colors[labels.length ? i : 0], 'stroke-width': 2.5, 'stroke-dasharray': '6 4'});
    });

    // Place the highlighted label first, then keep the rest clear of dots and one another.
    const dots = visible.map(p => ({p, xy: screen(p.point)})).sort((a,b) => (b.p === active) - (a.p === active));
    const boxes = dots.map(({xy:[x,y]}) => [x-6, y-6, x+6, y+6]);
    for (const {p, xy:[x,y]} of dots.slice().reverse()) {
      const dot = mark('circle', {cx:x, cy:y, r:p === active ? 7 : 5, fill:p === active ? '#b33d12' : '#234d50', stroke:'#fff', 'stroke-width':2, 'data-name':p.name});
      const title = document.createElementNS(svg.namespaceURI, 'title');
      title.textContent = p.name;
      dot.append(title);
    }
    for (const {p, xy:[x,y]} of dots) {
      if (x < 0 || x > w || y < 0 || y > h) continue;
      const text = mark('text', {'data-name':p.name, fill:p === active ? '#922905' : '#243831'});
      text.textContent = p.name;
      const len = text.getComputedTextLength();
      const positions = [[x+11,y], [x-11-len,y], [x-len/2,y-19], [x-len/2,y+19]];
      const pos = positions.find(([l,m]) => l > 3 && l+len < w-3 && m > 10 && m < h-10 &&
        !boxes.some(([a,b,c,d]) => l < c+3 && l+len > a-3 && m-9 < d && m+9 > b));
      if (!pos) { text.remove(); continue; }
      const [l,m] = pos;
      boxes.push([l,m-9,l+len,m+9]);
      text.setAttribute('x', l);
      text.setAttribute('y', m+4);
    }
    caption.replaceChildren();
    if (!active) caption.textContent = 'No matching pins. Try a different place or country.';
    else {
      const url = `/places/${active.slug}/`;
      const link = active.slug && location.pathname !== url;
      const name = document.createElement(link ? 'a' : 'strong');
      if (link) name.href = url;
      name.textContent = active.name;
      caption.append(name, active.modern ? ` · ${active.modern}` : '');
    }
    minus.disabled = zoom <= .5 || !active;
    plus.disabled = zoom >= 32 || !active;
  }

  const normalize = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  function filter() {
    zoom = 1;
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', layer === i-1));
    const query = normalize(input?.value.trim() || '');
    visible = pins.filter(p => layer < 0 || lines[layer].some(([x,y]) => p.point[0] === x && p.point[1] === y));
    if (query) visible = visible.filter(p => normalize(`${p.name} ${p.modern}`).includes(query));
    select.replaceChildren(...visible.map(p => new Option(p.name, p.name)));
    select.disabled = !visible.length;
    draw();
  }
  marks.onclick = e => {
    if (e.target.dataset.name) { select.value = e.target.dataset.name; draw(); }
  };
  if (input) input.oninput = filter;
  select.onchange = draw;
  minus.onclick = () => { zoom /= 2; draw(); };
  plus.onclick = () => { zoom *= 2; draw(); };
  fit.onclick = () => { zoom = 1; draw(); };
  filter();
  new ResizeObserver(draw).observe(svg);
})();
