(() => {
  "use strict";
  const overview = document.getElementById("record-overview");
  if (!overview) return;
  const sections = [...document.querySelectorAll("details.record-section")];
  const controls = overview.querySelector(".record-controls");
  if (controls) controls.hidden = false;
  function reveal(hash, scroll) {
    if (!hash || hash === "#") return;
    let id;
    try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (!target) return;
    let node = target;
    while (node) {
      if (node.tagName === "DETAILS") node.open = true;
      node = node.parentElement;
    }
    if (scroll) requestAnimationFrame(() => target.scrollIntoView({block: "start"}));
  }
  overview.addEventListener("click", event => {
    const button = event.target.closest("button[data-record-action]");
    if (!button) return;
    const expand = button.dataset.recordAction === "expand";
    sections.forEach(section => { section.open = expand; });
  });
  document.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    reveal(link.hash, false);
    if (link.hash === location.hash) reveal(link.hash, true);
  });
  window.addEventListener("hashchange", () => reveal(location.hash, true));
  window.addEventListener("load", () => reveal(location.hash, true), {once:true});
  reveal(location.hash, true);
  let printState;
  window.addEventListener("beforeprint", () => {
    printState = sections.map(section => section.open);
    sections.forEach(section => {section.open = true;});
  });
  window.addEventListener("afterprint", () => {
    if (printState) sections.forEach((section,i) => {section.open = printState[i];});
    printState = undefined;
  });
})();
