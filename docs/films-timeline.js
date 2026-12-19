(() => {
  function reveal(hash, scroll) {
    if (!hash || hash === "#") return;
    let id;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    const target = document.getElementById(id);
    const year = target?.closest("details.timeline-year");
    if (!year) return;
    year.open = true;
    if (scroll) requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  }
  window.addEventListener("hashchange", () => reveal(location.hash, true));
  document.querySelectorAll(".timeline-index a").forEach(link => {
    link.addEventListener("click", event => {
      if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        reveal(link.hash, false);
      }
    });
  });
  reveal(location.hash, true);
})();
