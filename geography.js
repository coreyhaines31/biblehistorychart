/* Selected historical geography for the timeline atlas. Original schematic
 * sketches in degrees east/north, not traced boundaries. Reference points:
 *   Ian Mladjov, Israel and Judah c. 880 BC; Assyria c. 840, 705 and 650 BC:
 *   https://sites.google.com/a/umich.edu/imladjov/maps
 *   National Geographic, Babylon (especially Nebuchadnezzar II):
 *   https://images.nationalgeographic.org/image/upload/v1645781942/EducationHub/files/babylonian-empires-map.pdf
 *   Society of Biblical Literature, Achaemenid extent and satrapies:
 *   https://www.bibleodyssey.org/map-gallery/persian-empire-map
 *
 * These are representative phases, not annual reconstructions. Shading can
 * include tributaries (e.g. Judah), not just directly administered provinces.
 * Omitted areas do not imply independence. Mobile frontiers, short campaigns
 * and revolts are mostly omitted; water follows the modern base map. Ridge
 * marks suggest orientation only, not elevations or reconstructed terrain.
 */
function geography(m, year, width) {
  if (m !== MAPS.region) return "";
  const project = ([lon, lat]) => [(lon - m.box[0]) * m.k * m.s, (m.box[3] - lat) * m.s];
  const point = ([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`;
  const close = width < 125, font = width / 38;
  let areas = "", labels = "", marks = "";

  // Draw pairs of downhill strokes on either side of each ridge line.
  const ridges = [
    [[29.5,37.3],[32,36.9],[34.5,37.4],[36.5,37.9],[39,38.4],[42,38]], // Taurus
    [[38,40.6],[41,40.8],[43,40.2]], // Pontic
    [[37.5,44.7],[41,43.3],[44.5,42.7],[48.5,41]], // Caucasus
    [[43,37.7],[45,36.3],[46.8,34.5],[49,32.7],[51.5,30.5],[54,28.7],[56,27.8]], // Zagros
    [[48.8,37.6],[50.5,36.4],[52.5,35.9],[55,36.5],[58,37.3]], // Alborz
    [[35.6,33.5],[35.9,34.1],[36.1,34.5]], // Lebanon
    [[35.8,33.4],[36.3,33.9],[36.6,34.4]], // Anti-Lebanon
    [[35.3,32.5],[35.2,31.9],[35.1,31.5],[35,31.3]], // Central highlands
    [[35.9,32.5],[35.8,31.9],[35.7,31.2],[35.5,30.3],[35.4,29.7]], // Transjordan
    [[33.1,28.7],[34,26.5],[35,24.5],[36.1,22.5]], // Eastern Desert
    [[36,28.5],[37.4,26.8],[39,24],[40.5,21],[42,18],[44,15]], // Hejaz and Asir
  ];
  for (const ridge of ridges) {
    const line = ridge.map(project);
    for (let i = 1; i < line.length; i++) {
      const [x, y] = line[i - 1], dx = line[i][0] - x, dy = line[i][1] - y;
      const length = Math.hypot(dx, dy), count = Math.ceil(length / (close ? 0.55 : 2.6));
      for (let j = 0; j < count; j++) {
        const t = (j + 0.5) / count, size = (close ? 1 : 4) * (0.8 + 0.2 * Math.sin(j * 4));
        for (const side of [-1, 1]) {
          const slope = (d) => point([x + dx * t + (dx * 0.35 - side * dy) * d / length,
                                      y + dy * t + (dy * 0.35 + side * dx) * d / length]);
          marks += `M${slope(size * 0.15)}L${slope(size)}`;
        }
      }
    }
  }

  // Small kingdoms need offshore callouts at regional scale. Keep labels
  // outside the land clip; pins and their labels are drawn above this layer.
  function territory(name, color, outline, anchor, callout) {
    const path = outline.map(project).map(point).join("L");
    areas += `<path d="M${path}Z" fill="${color}" fill-opacity=".17" stroke="${color}" stroke-opacity=".68" stroke-width="1.1" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/>`;
    if (!name) return;
    let [x, y] = project(anchor);
    if (callout && !close) {
      const end = project(callout);
      labels += `<line x1="${x}" y1="${y}" x2="${end[0]}" y2="${end[1]}" stroke="${color}" vector-effect="non-scaling-stroke"/>`;
      [x, y] = end;
      x -= font * 0.25;
    }
    labels += `<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" dy=".32em" text-anchor="${callout && !close ? "end" : "middle"}" style="font-size:${font.toFixed(2)}px;fill:${color};stroke-width:2px">${name}</text>`;
  }

  // Signed chart years (negative = BC). Use the new phase at each transition.
  const y = Math.round(year);
  const assyria = "#86503e", babylon = "#345b88", persia = "#704582";
  if (y >= -911 && y < -732) {
    territory("Neo-Assyria", assyria, [[38,36],[38,37.5],[41,37.7],[44,37.2],[45.5,35.5],[44,34.4],[42,34.7],[40,35.6]], [41.4,36.2]);
  } else if (y >= -732 && y < -612) {
    // Expansion into Syria, then incorporation of Samaria. Leave the last
    // Assyrian remnant at Harran unshown after the sack of Nineveh.
    const south = y < -722 ? [[36.5,32.6],[35.5,32.7],[34.8,32.9]] : [[36,31.5],[35.4,30.9],[34,31.2]];
    territory("Neo-Assyria", assyria, [[35,36],[35,37.4],[38,38],[42,37.8],[44.5,37],[46,35],[46,33.8],
      [43,33.5],[41,34],[39.5,35],[38,35.2],[37,33.5],...south,[35,34]], close ? [36,33.1] : [40.8,36.4]);
  }
  if (y >= -626 && y < -539) {
    // Southern core before Carchemish; later the Euphrates corridor and Levant.
    const west = y < -605 ? [[42.5,33.6],[43.5,34]] : [[40,34.2],[38.5,34.7],[37.6,33.7],[36.3,31.2],
      [35.4,30],[33.9,31.1],[35,34],[35.4,36],[37.8,37.2],[40,36.8],[42.5,35.5],[44,34.5]];
    territory("Babylonia", babylon, [[46,34],[48.5,31],[48,29.7],[46,30],[43.5,31.7],[42,33],...west],
      close && y >= -605 ? [36,33.1] : [45,32.1]);
  }
  if (y >= -539 && y < -332) {
    // Western Achaemenid lands only; the empire continues off the east edge.
    territory("Persian Empire", persia, [[34,31],[35,35],[34,36],[28,35.5],[25.7,37],[26,40.8],[30,41.5],
      [35,42.4],[41,41.6],[45,41.5],[49,40.5],[50,37.3],[54,37],[57,39],[60,40],[64,40],
      [64,25],[57,25],[55,26.5],[50,28],[47.5,29.5],[44,30.8],[41,33.5],[38.5,34],[36.5,31.5],[35,30]],
      close ? [36,33.1] : [48,34.8]);
    if (y >= -525 && (y < -404 || y >= -343)) {
      territory(null, persia, [[34.4,31.4],[32,32],[29,31.6],[30.5,29],[31.5,26],[32.5,23.8],[33.5,24],
        [33.4,26.5],[32,29.5],[34,30.5]], null);
    }
  }
  if (y >= -931 && y < -722) {
    const north = y < -732 ? [[35,32.8],[35.6,33.3],[36,32.6],[35.9,32.2]] : [[35,32.5],[35.5,32.5]];
    territory("Israel", "#326761", [[34.9,32.1],...north,[35.5,31.95],[35.15,31.9]], [35.3,32.25], [31,33.3]);
  }
  if (y >= -931 && y < -586) {
    territory("Judah", "#905818", [[34.8,31.8],[35.15,31.9],[35.5,31.95],[35.4,31.3],[35.1,31.05],
      [34.6,31.15],[34.7,31.5]], [35.05,31.45], [31,30.8]);
  }

  return `<g pointer-events="none" stroke-linejoin="round" stroke-linecap="round">
    <clipPath id="atlas-dry-land"><path clip-rule="evenodd" d="${m.land}${m.lakes}"/></clipPath>
    <g clip-path="url(#atlas-dry-land)">${areas}<path d="${marks}" fill="none" stroke="#786446" stroke-opacity=".22" stroke-width=".8" vector-effect="non-scaling-stroke"/></g>${labels}</g>`;
}
