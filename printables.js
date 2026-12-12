(() => {
  const form = document.getElementById("sheet-maker");
  if (!form) return;
  const preview = document.getElementById("sheet-preview");
  const title = preview.querySelector("h2");
  const boxes = [...preview.querySelectorAll("input")];
  const print = document.getElementById("sheet-print");
  const save = document.getElementById("sheet-save");

  function update() {
    title.textContent = document.getElementById("sheet-name").value.trim() || "Bible timeline";
    const count = boxes.filter(box => box.checked).length;
    document.getElementById("sheet-count").textContent = count ? `${count} of ${boxes.length} events selected` : "Select at least one event to print or download.";
    print.disabled = save.disabled = !count;
  }
  form.hidden = false;
  form.addEventListener("submit", event => event.preventDefault());
  form.addEventListener("input", update);
  preview.addEventListener("change", update);
  form.querySelectorAll("[data-select]").forEach(button => button.addEventListener("click", () => {
    const key = button.dataset.select;
    for (const box of boxes) box.checked = key === "main" ? box.defaultChecked : key === "all" || key === box.dataset.group;
    update();
  }));
  print.onclick = () => window.print();
  save.onclick = () => {
    const selected = boxes.filter(box => box.checked);
    const height = 190 + selected.length * 48;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", `0 0 920 ${height}`);
    svg.setAttribute("width", "920");
    svg.setAttribute("height", height);
    function draw(tag, attrs, text = "") {
      const node = document.createElementNS(svg.namespaceURI, tag);
      for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
      node.textContent = text;
      svg.append(node);
    }
    draw("rect", { width: 920, height, fill: "white" });
    draw("text", { x: 36, y: 58, "font-family": "serif", "font-size": Math.min(36, 840 / title.textContent.length), "font-weight": "bold" }, title.textContent);
    selected.forEach((box, index) => {
      const y = 110 + index * 48;
      draw("line", { x1: 36, x2: 884, y1: y - 30, y2: y - 30, stroke: "#c3c9be" });
      [...box.parentElement.children].slice(1).forEach((cell, col) => {
        draw("text", { x: [36, 228, 666][col], y, fill: col ? "#232724" : "#99360f", "font-family": "sans-serif", "font-size": col === 1 ? 19 : 16 }, cell.textContent);
      });
    });
    draw("text", { x: 36, y: height - 70, "font-family": "sans-serif", "font-size": 14 }, "Estimates, not to scale. Traditional early chronology; Exodus and other dates disputed. c. = approximately.");
    draw("text", { x: 36, y: height - 38, "font-size": 20 }, "BibleHistoryChart.org");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" }));
    link.download = "bible-timeline.svg";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  };
  update();
})();
