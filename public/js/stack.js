(() => {
  "use strict";

  const app = window.CAIRN_APP;
  const diagram = document.getElementById("architecture");
  const sheet = document.getElementById("stack-sheet");
  if (!app || !diagram || !sheet) return;

  const t = app.t;
  const entries = app.entries();
  const byKey = new Map([...diagram.querySelectorAll("[data-copy]")].map((node) => [node.dataset.copy, node]));

  function el(tag, className, children = []) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...children.filter(Boolean));
    return node;
  }

  function boxLink(node) {
    const button = el("button", "card__link", [entries.get(node).name]);
    button.type = "button";
    button.addEventListener("click", () => { hover(null); select(node); node.focus({ preventScroll: true }); });
    button.addEventListener("pointerenter", () => hover(node));
    button.addEventListener("pointerleave", () => hover(null));
    button.addEventListener("focus", () => hover(node));
    button.addEventListener("blur", () => hover(null));
    return button;
  }

  const sheetContent = app.setUpCard(sheet, {
    closeLabel: t("diagram.sheet.close"),
    onClose: () => {
      setShown(false);
      if (selected) selected.focus({ preventScroll: true });
    },
  });

  function render(node, step) {
    const entry = entries.get(node);
    const facts = [];
    const fact = (label, value, className) => facts.push(el("div", className ? `card__fact ${className}` : "card__fact", [el("dt", null, [label]), el("dd", null, [value])]));

    if (step) {
      fact(t("diagram.sheet.inRequest"), el("span", null, [el("code", null, [step.service]), " ", step.text]), "is-step");
    }
    if (entry.kind === "component") {
      const layer = node.closest(".layer");
      if (layer && entries.has(layer) && !layer.classList.contains("is-out-of-scope")) {
        const branch = el("span", "card__branch");
        branch.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 5v9a3 3 0 0 0 3 3h6"/><circle cx="18" cy="17" r="2" fill="currentColor"/></svg>';
        fact(el("span", null, [branch, t("diagram.sheet.layer")]), boxLink(layer), "is-part-of");
        const others = [...layer.querySelectorAll(".comp")].filter((comp) => comp !== node);
        const othersLabel = others.length === 1 ? t("diagram.sheet.alsoInLayerOne") : `${t("diagram.sheet.alsoInLayer")} (${others.length})`;
        if (others.length) fact(othersLabel, el("span", "card__links", others.map(boxLink)));
      }
    }
    if (entry.kind === "layer" || entry.kind === "crossCutting") {
      const comps = [...node.querySelectorAll(".comp")];
      if (comps.length) fact(`${t("diagram.sheet.components")} (${comps.length})`, el("span", "card__links", comps.map(boxLink)));
      if (entry.kind === "crossCutting") fact(t("diagram.sheet.appliesTo"), t("diagram.sheet.allLayers"));
    }

    sheetContent.replaceChildren(...[
      el("p", "card__kind", [t(`diagram.kinds.${entry.kind}`)]),
      el("h2", "card__title", [entry.name]),
      el("p", "card__text", [entry.tooltip]),
      facts.length && el("dl", "card__facts", facts),
    ].filter(Boolean));
  }

  let selected = null;
  function select(node, { address = true, step = null } = {}) {
    if (!entries.has(node)) return;
    if (selected) selected.classList.remove("is-selected");
    selected = node;
    if (shown()) node.classList.add("is-selected");
    render(node, step);
    if (address) history.replaceState(null, "", `${location.pathname}${location.search}#${node.dataset.copy}`);
  }

  const toggle = document.getElementById("sheet-toggle");
  function shown() { return !document.documentElement.classList.contains("stack-sheet-hidden"); }
  function setShown(show) {
    document.documentElement.classList.toggle("stack-sheet-hidden", !show);
    sheet.hidden = !show;
    if (toggle) toggle.setAttribute("aria-expanded", String(show));
    if (selected) selected.classList.toggle("is-selected", show);
    if (!show && location.hash) history.replaceState(null, "", location.pathname + location.search);
  }
  if (toggle) toggle.addEventListener("click", () => setShown(!shown()));

  const fromAddress = () => byKey.get(decodeURIComponent(location.hash.slice(1)));
  const start = fromAddress();
  select(start || byKey.get("modelAccess.modelServer"), { address: false });
  setShown(Boolean(start));
  window.addEventListener("hashchange", () => { const node = fromAddress(); if (node) { select(node, { address: false }); setShown(true); } });

  const targetOf = (event) => (event.target instanceof Element ? event.target.closest("[data-copy]") : null);
  const wide = () => app.sheetQuery.matches;

  function open(node) {
    select(node);
    setShown(true);
  }
  diagram.addEventListener("click", (event) => {
    if (!wide()) return;
    const node = targetOf(event);
    if (node) open(node);
  });
  diagram.addEventListener("keydown", (event) => {
    if (!wide() || (event.key !== "Enter" && event.key !== " ")) return;
    const node = targetOf(event);
    if (node) { event.preventDefault(); open(node); }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && wide() && shown()) setShown(false);
  });

  let hovered = null;
  function hover(node) {
    if (hovered === node) return;
    if (hovered) hovered.classList.remove("is-hovered");
    hovered = node;
    if (node) node.classList.add("is-hovered");
  }
  diagram.addEventListener("pointerover", (event) => { if (wide() && event.pointerType !== "touch") hover(targetOf(event)); });
  diagram.addEventListener("pointerleave", () => hover(null));

  window.CAIRN_STACK = { select, node: (key) => byKey.get(key) };
})();
