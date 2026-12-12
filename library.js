(() => {
  const input = document.querySelector(".study-search input");
  if (!input) return;
  const cards = document.querySelector(".study-collections");
  const results = document.querySelector(".study-results");
  const groups = document.querySelectorAll(".study-group");
  const words = (text) => text.toLowerCase().replace(/[’']/g, "").split(/[^a-z0-9]+/).filter(Boolean);
  const entries = [...document.querySelectorAll(".study-directory li")].map((el) => {
    const title = el.closest(".study-group")?.querySelector("h2").textContent || "";
    return [el, words(`${title} ${el.textContent}`).join(" ")];
  });
  function filter() {
    const terms = words(input.value);
    if (cards) cards.hidden = !!terms.length;
    if (results) results.hidden = !terms.length;
    let count = 0;
    for (const [el, text] of entries) {
      el.hidden = !terms.every((term) => text.includes(term));
      if (!el.hidden) count++;
    }
    for (const group of groups) group.hidden = !group.querySelector("li:not([hidden])");
    document.querySelector(".study-status").textContent = !terms.length ? "" : count ? `${count} ${count === 1 ? "guide" : "guides"}` : "No matches. Try a name or a shorter phrase.";
  }
  input.parentElement.hidden = false;
  input.value = new URLSearchParams(location.search).get("q") || "";
  input.addEventListener("input", filter);
  filter();
})();
