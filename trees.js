(() => {
  const branches = document.querySelector(".branches");
  if (branches) {
    const toggle = document.createElement("button");
    const all = branches.querySelectorAll("details");
    const expanded = () => [...all].every(row => row.open);
    const label = () => { toggle.textContent = expanded() ? "Collapse all branches" : "Expand all branches"; };
    toggle.addEventListener("click", () => {
      const open = !expanded();
      all.forEach(row => { row.open = open; });
      label();
    });
    branches.addEventListener("toggle", label, true);
    label();
    branches.prepend(toggle);
    return;
  }

  const finder = document.getElementById("kinship");
  if (!finder) return;
  const { edges, links } = JSON.parse(finder.dataset.family);
  const [first, second] = finder.querySelectorAll("select");
  const result = finder.querySelector("[aria-live]");
  const graph = new Map();
  const labels = {
    child: ["is a parent of", "is a child of"],
    line: ["precedes in the genealogy:", "follows in the genealogy:"],
    household: ["raised", "was raised by"],
    spouse: ["married", "married"],
    relative: ["is a relative of", "is a relative of"],
    brothers: ["has a brother named in Mark:", "is called a brother of"]
  };
  for (const [a, b, kind, ref] of edges) {
    for (const [i, from, to] of [[0, a, b], [1, b, a]]) {
      if (!graph.has(from)) graph.set(from, []);
      const dir = kind === "child" || kind === "line" ? (i ? "up" : "down") : "other";
      graph.get(from).push({ from, to, dir, kind, ref, label: labels[kind][i] });
    }
  }

  // First allow only up-then-down paths. A shared child is not a common
  // ancestor, and an affinal shortcut need not follow the family line.
  function find(start, end, lineageOnly) {
    const queue = [{ name: start, path: [], down: false }];
    const seen = new Set();
    for (const { name, path, down } of queue) {
      if (name === end) return path;
      const key = name + (lineageOnly && down ? ":down" : "");
      if (seen.has(key)) continue;
      seen.add(key);
      for (const step of graph.get(name)) {
        if (lineageOnly && (step.dir === "other" || (down && step.dir === "up"))) continue;
        queue.push({ name: step.to, path: [...path, step], down: step.dir === "down" });
      }
    }
  }

  function render() {
    const a = first.value, b = second.value;
    const direct = graph.get(a).find(step => step.to === b);
    const line = find(a, b, true);
    const path = direct ? [direct] : line || find(a, b, false);
    if (!path || !path.length) {
      result.textContent = path ? "Choose two different people." : "No connection found in these passages.";
      return;
    }
    const title = document.createElement("h2");
    const pivot = path.findIndex(step => step.dir === "down");
    if (direct) title.textContent = `${a} ${direct.label} ${b}`;
    else if (!line) title.textContent = `Family connections from ${a} to ${b}`;
    else if (pivot === 1 && path.length === 2 && path.every(step => step.kind === "child")) {
      title.textContent = `${a} and ${b} are siblings through ${path[0].to}`;
    } else if (pivot > 0) title.textContent = `${a} and ${b} share an ancestor: ${path[pivot].from}`;
    else title.textContent = pivot === 0 ? `${a} is an ancestor of ${b}` : `${a} descends from ${b}`;
    const list = document.createElement("ol");
    for (const step of path) {
      const item = document.createElement("li");
      for (const name of [step.from, step.to]) {
        if (name === step.to) item.append(` ${step.label} `);
        const person = document.createElement(links[name] ? "a" : "strong");
        if (links[name]) person.href = links[name];
        person.textContent = name;
        item.append(person);
      }
      const source = document.createElement("small");
      source.textContent = step.ref;
      item.append(source);
      list.append(item);
    }
    result.replaceChildren(title);
    if (path.some(step => step.kind === "line")) result.append("Genealogies can skip generations. Adjacent names need not be parent and child.");
    result.append(list);
  }
  finder.querySelector("form").addEventListener("submit", event => {
    event.preventDefault();
    render();
  });
  finder.addEventListener("change", () => { result.textContent = ""; });
  finder.hidden = false;
  render();
})();
