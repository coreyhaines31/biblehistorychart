(() => {
  const filter = document.querySelector(".reference-filter");
  if (!filter) return;
  const input = filter.querySelector("input");
  const output = filter.querySelector("output");
  const entries = document.querySelectorAll(".reference-list li");
  const normalize = text => text.toLowerCase().replace(/’/g, "'").replace(/–/g, "-");
  function update() {
    const query = normalize(input.value.trim());
    let count = 0;
    for (const entry of entries) {
      entry.hidden = !normalize(entry.textContent).includes(query);
      if (!entry.hidden) count++;
    }
    output.textContent = count ? `${count} of ${entries.length}` : "No matches";
  }
  filter.hidden = false;
  input.addEventListener("input", update);
  update();
})();
