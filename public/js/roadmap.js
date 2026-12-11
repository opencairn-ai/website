(() => {
  "use strict";

  const app = window.CAIRN_APP;
  const table = document.getElementById("roadmap-table");
  const filters = document.getElementById("roadmap-filters");
  if (!app || !table || !filters) return;

  const TIMES = ["now", "next", "later"];

  const language = new URLSearchParams(location.search).get("lang");

  const texts = new Map();
  function text(key, values = {}) {
    if (!texts.has(key)) texts.set(key, app.t(`roadmap.${key}`));
    return texts.get(key).replace(/\{(\w+)\}/g, (match, name) => (name in values ? values[name] : match));
  }

  const workstreams = Object.entries(app.t("roadmap.workstreams") || {});
  const WORKSTREAMS = workstreams.map(([id, workstream]) => ({ id, label: workstream.name }));
  const WHEN = TIMES.map((id) => ({ id, label: text(`times.${id}.name`) }));

  const state = {
    workstreams: [],
    when: "",
  };

  renderFilters();
  renderRows();

  function renderFilters() {
    filters.replaceChildren(
      menu("workstream", WORKSTREAMS, state.workstreams, (ids) => { state.workstreams = ids; }, { multiple: true }),
      menu("when", WHEN, state.when, (id) => { state.when = id; }),
    );
  }

  function menu(name, options, current, set, { multiple = false } = {}) {
    const label = text(`filters.${name}`);
    return app.filterMenu({
      id: `roadmap-filter-${name}`,
      name: label,
      nameText: text("filters.name", { name: label }),
      all: text("filters.all"),
      options,
      value: current,
      multiple,
      onChange: (value) => { set(value); renderFilters(); renderRows(); },
    });
  }

  function renderRows() {
    const shownWorkstreams = workstreams.filter(([id]) => !state.workstreams.length || state.workstreams.includes(id));
    const groups = TIMES.filter((when) => !state.when || state.when === when).map((when) => {
      const rows = shownWorkstreams.flatMap(([id, workstream]) =>
        (Array.isArray(workstream[when]) ? workstream[when] : []).map((entry) => itemRow(entry, workstream.name)));
      if (!rows.length) {
        const cell = el("td", "roadmap-empty", text("empty"));
        cell.colSpan = 3;
        rows.push(el("tr", null, [cell]));
      }
      return el("tbody", "roadmap-group", [groupRow(when), ...rows]);
    });
    for (const old of table.querySelectorAll("tbody")) old.remove();
    table.append(...groups);
  }

  function groupRow(when) {
    const cell = el("th", null, [
      el("span", "roadmap-group__name", text(`times.${when}.name`)),
    ]);
    cell.scope = "rowgroup";
    cell.colSpan = 3;
    return el("tr", "roadmap-group__head", [cell]);
  }

  function itemRow(entry, workstreamName) {
    const { title, text: sentence, layer } = typeof entry === "string" ? { title: entry } : entry;
    const where = el("span", "roadmap-item__where", [workstreamName]);
    const tag = layerTag(layer);
    if (tag) where.append(" · ", tag.cloneNode(true));
    return el("tr", "roadmap-item", [
      el("td", "roadmap-cell-item", [
        el("span", "roadmap-item__title", title),
        sentence && el("span", "roadmap-item__text", sentence),
        where,
      ]),
      el("td", "roadmap-cell-nowrap", workstreamName),
      el("td", "roadmap-cell-nowrap", tag ? [tag] : []),
    ]);
  }

  function layerTag(path) {
    if (!path) return null;
    const name = app.t(`stack.${path.split(".")[0]}.name`, { optional: true });
    if (!name || !app.t(`stack.${path}.name`, { optional: true })) {
      console.warn(`[roadmap] "${path}" is not a layer or a component under "stack" in the copy files.`);
      return null;
    }
    const link = el("a", "roadmap-tag", name);
    link.href = `stack.html${language ? `?lang=${encodeURIComponent(language)}` : ""}#${path}`;
    link.title = text("layerLink", { layer: name });
    return link;
  }

  function el(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (Array.isArray(content)) node.append(...content.filter(Boolean));
    else if (content != null) node.textContent = content;
    return node;
  }
})();
