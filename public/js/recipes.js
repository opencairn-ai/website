(() => {
  "use strict";

  const SHOW_MODEL_SEARCH = false;

  const app = window.CAIRN_APP;
  const loadRecipes = window.CAIRN_RECIPES_SOURCE;
  const filters = document.getElementById("recipe-filters");
  const results = document.getElementById("recipe-results");
  const sheet = document.getElementById("recipe-sheet");
  if (!app || !loadRecipes || !filters || !results || !sheet) return;

  const COLUMNS = [
    { key: "model" },
    { key: "hardware" },
    { key: "server" },
    { key: "context", tip: "tips.tags.context", className: "recipe-col-context" },
    { key: "tools", tip: "tips.tags.tools", className: "recipe-col-mark" },
    { key: "reasoning", tip: "tips.tags.reasoning", className: "recipe-col-mark" },
  ];

  let RECIPES = [];
  let byId = new Map();

  const state = {
    selected: "",
    hardware: "",
    query: "",
    file: "model-server-config.yaml",
  };

  const texts = new Map();
  function text(key, values = {}) {
    if (!texts.has(key)) texts.set(key, app.t(`recipes.${key}`));
    return texts.get(key).replace(/\{(\w+)\}/g, (match, name) => (name in values ? values[name] : match));
  }

  const HARDWARE = () => unique(RECIPES.map((r) => r.hardware)).map((id) => ({ id, label: hardwareName(id) }));

  const genericFor = (hardware) => {
    const generic = `${hardware.split("-")[0]}-any`;
    return generic !== hardware && HARDWARE().some((h) => h.id === generic) ? generic : null;
  };

  const fromAddress = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    return byId.has(id) ? id : null;
  };

  // Names of hardware and model servers. The copy gives the known names, so a
  // new recipe in the repository still gets a readable name.
  function hardwareName(id) {
    return app.t(`recipes.hardwareNames.${id}`, { optional: true }) || readable(id);
  }

  function serverName(id) {
    return app.t(`recipes.serverNames.${id}`, { optional: true }) || readable(id);
  }

  function readable(id) {
    return id.replace(/-any$/, "").replace(/-/g, " ").toUpperCase();
  }

  const sheetToggle = document.getElementById("recipe-sheet-toggle");
  function setSheetShown(show) {
    document.documentElement.classList.toggle("recipe-sheet-hidden", !show);
    if (sheetToggle) sheetToggle.setAttribute("aria-expanded", String(show));
  }
  if (sheetToggle) {
    sheetToggle.addEventListener("click", () => setSheetShown(sheetToggle.getAttribute("aria-expanded") !== "true"));
  }
  const sheetShown = () => !document.documentElement.classList.contains("recipe-sheet-hidden");

  const sheetContent = app.setUpCard(sheet, {
    closeLabel: text("sheet.close"),
    onClose: () => { setSheetShown(false); if (sheetToggle) sheetToggle.focus(); },
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    if (document.querySelector("#tip.is-visible")) return;
    if (!app.sheetQuery.matches || !sheetShown()) return;
    const focusWasInCard = sheet.contains(document.activeElement);
    setSheetShown(false);
    if (focusWasInCard && sheetToggle) sheetToggle.focus();
  });

  window.addEventListener("hashchange", () => {
    const id = fromAddress();
    if (id && id !== state.selected) { state.selected = id; setSheetShown(true); renderResults(); }
  });

  results.setAttribute("aria-live", "polite");
  renderColumns();
  renderFilters();
  setUpTips();
  load();

  function load() {
    results.replaceChildren(statusRow(text("loading"), "recipe-loading"));
    sheetContent.replaceChildren(el("p", "recipe-empty", [text("noSelection")]));
    loadRecipes()
      .then(show)
      .catch((error) => {
        console.error("[recipes] The page could not read the recipes from opencairn-stack.", error);
        showFailed();
      });
  }

  function show(recipes) {
    RECIPES = recipes;
    byId = new Map(recipes.map((recipe) => [recipe.id, recipe]));
    const address = fromAddress();
    if (address) state.selected = address;
    else if (!byId.has(state.selected)) state.selected = recipes.length ? recipes[0].id : "";
    renderFilters();
    renderResults();
  }

  function showFailed() {
    const cell = statusRow(text("failed"), "recipe-error");
    const retry = el("button", "recipe-retry", [text("retry")]);
    retry.type = "button";
    retry.addEventListener("click", load);
    cell.append(retry);
    results.replaceChildren(el("tr", null, [cell]));
  }

  function statusRow(label, className) {
    const cell = el("td", className, [label]);
    cell.colSpan = COLUMNS.length;
    return cell;
  }

  function renderFilters() {
    const search = SHOW_MODEL_SEARCH && (filters.querySelector(".recipe-search") || searchField());
    filters.replaceChildren(...[
      menu("hardware", HARDWARE(), state.hardware, (id) => { state.hardware = id; }),
      search,
    ].filter(Boolean));
  }

  function menu(name, options, current, set, { multiple = false } = {}) {
    const label = text(`filters.${name}`);
    return app.filterMenu({
      id: `recipe-filter-${name}`,
      name: label,
      nameText: text("filters.name", { name: label }),
      all: text("filters.all"),
      options,
      value: current,
      multiple,
      onChange: (value) => { set(value); renderFilters(); renderResults(); },
    });
  }

  function searchField() {
    const input = el("input", "filter-input");
    input.type = "search";
    input.id = "recipe-filter-model";
    input.placeholder = text("filters.modelPlaceholder");
    input.addEventListener("input", () => { state.query = input.value.trim(); renderResults(); });
    const label = el("label", "sr-only", [text("filters.model")]);
    label.htmlFor = input.id;
    return el("div", "recipe-search", [label, input]);
  }

  function renderResults() {
    const query = state.query.toLowerCase();
    const matches = (r) => !query || `${r.publisher}/${r.model}`.toLowerCase().includes(query);

    const hardware = state.hardware;
    const generic = hardware && genericFor(hardware);
    const visible = (hardware
      ? [...RECIPES.filter((r) => r.hardware === hardware), ...RECIPES.filter((r) => r.hardware === generic)]
      : RECIPES
    ).filter(matches);

    if (!visible.some((r) => r.id === state.selected)) state.selected = visible.length ? visible[0].id : "";

    if (visible.length) results.replaceChildren(...visible.map(resultRow));
    else {
      const cell = statusRow(text("empty"), "recipe-empty");
      results.replaceChildren(el("tr", null, [cell]));
    }
    revealSelected();

    renderSheet();
  }

  function revealSelected() {
    const box = results.closest(".data-panel__scroll");
    const row = results.querySelector(".data-table__row.is-selected");
    if (!box || !row) return;
    const head = box.querySelector("thead").offsetHeight;
    const top = row.offsetTop - head;
    const bottom = row.offsetTop + row.offsetHeight;
    if (top < box.scrollTop) box.scrollTop = top;
    else if (bottom > box.scrollTop + box.clientHeight) box.scrollTop = bottom - box.clientHeight;
  }

  function renderColumns() {
    const columns = document.getElementById("recipe-columns");
    if (!columns) return;
    const heading = ({ key, tip, className }) => {
      const label = text(`columns.${key}`);
      const shown = shortTitle(key);
      const cell = el("th", className, [shown]);
      cell.scope = "col";
      if (shown !== label) { cell.setAttribute("aria-label", label); cell.title = label; }
      if (tip) {
        const name = el("span", "explain", [shown]);
        setTip(name, text("tips.kinds.fact"), label, text(tip));
        cell.replaceChildren(name);
      }
      return cell;
    };
    columns.replaceChildren(el("tr", null, COLUMNS.map(heading)));
  }

  function shortTitle(key) {
    return app.t(`recipes.columnsShort.${key}`, { optional: true }) || text(`columns.${key}`);
  }

  function resultRow(r) {
    const selected = r.id === state.selected;
    const pick = el("button", "recipe-pick", [
      el("span", "recipe-pick__model", [r.model]),
      el("span", "recipe-pick__publisher", [r.publisher]),
      el("span", "recipe-pick__where", [`${hardwareName(r.hardware)} · ${serverName(r.server)}`]),
    ]);
    pick.type = "button";
    pick.setAttribute("aria-pressed", String(selected));
    const row = el("tr", `data-table__row${selected ? " is-selected" : ""}`, [
      el("td", "recipe-cell-model", [pick]),
      el("td", "recipe-cell-nowrap", [hardwareName(r.hardware)]),
      el("td", "recipe-cell-nowrap", [serverName(r.server)]),
      el("td", null, [contextBar(r.facts.context)]),
      el("td", "recipe-cell-mark", [mark(r.facts.tools)]),
      el("td", "recipe-cell-mark", [mark(r.facts.reasoning)]),
    ]);
    row.addEventListener("click", (event) => {
      state.selected = r.id;
      setSheetShown(true);
      renderResults();
      const fromKey = event.detail === 0;
      results.querySelector(".data-table__row.is-selected .recipe-pick")?.focus({ preventScroll: true, focusVisible: fromKey });
      if (matchMedia("(max-width: 900px), (max-aspect-ratio: 1/1)").matches) sheet.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return row;
  }

  function contextBar(tokens) {
    const longest = Math.max(1, ...RECIPES.map((r) => r.facts.context || 0));
    const low = Math.log2(16384);
    const width = tokens ? Math.max(6, ((Math.log2(tokens) - low) / (Math.log2(longest) - low)) * 100) : 0;
    const fill = el("i");
    fill.style.width = `${width}%`;
    return el("span", `recipe-context${tokens ? "" : " is-default"}`, [
      tokens && el("span", "recipe-context__bar", [fill]),
      el("span", "recipe-context__value", [tokens ? `${Math.round(tokens / 1024)}K` : text("columns.contextDefault")]),
    ]);
  }

  function mark(on) {
    return app.mark(on, { yes: text("facts.yes"), no: text("facts.no") });
  }

  function setUpTips() {
    const tip = document.getElementById("tip");
    const body = document.querySelector(".recipe-body");
    if (!tip || !body) return;
    const [kind, name, description] = ["kind", "name", "text"].map((part) => tip.querySelector(`.tip__${part}`));
    let active = null;

    function show(node) {
      if (node === active) return;
      active = node;
      kind.textContent = node.dataset.tipKind;
      name.textContent = node.dataset.tipName;
      description.textContent = node.dataset.tipText;
      description.style.whiteSpace = "pre-line";

      const box = node.getBoundingClientRect();
      const margin = 8;
      tip.style.transform = "translate(0, 0)";
      const { width, height } = tip.getBoundingClientRect();
      let top = box.top - height - margin;
      if (top < margin) top = box.bottom + margin;
      const left = Math.max(margin, Math.min(box.left + box.width / 2 - width / 2, document.documentElement.clientWidth - width - margin));
      tip.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
      tip.classList.add("is-visible");
    }

    function hide() {
      active = null;
      tip.classList.remove("is-visible");
    }

    body.addEventListener("pointerover", (event) => {
      const node = event.pointerType !== "touch" && event.target instanceof Element && event.target.closest("[data-tip-text]");
      if (node) show(node); else hide();
    });
    body.addEventListener("pointerleave", hide);
    body.addEventListener("click", hide);
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") hide(); });
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("resize", hide);
  }

  function renderSheet() {
    const r = byId.get(state.selected);
    history.replaceState(null, "", r ? `#${r.id}` : location.pathname + location.search);
    if (!r) {
      sheetContent.replaceChildren(el("p", "recipe-empty", [text("noSelection")]));
      return;
    }

    const facts = r.facts;
    const file = r.files.find((f) => f.name === state.file) || r.files.find((f) => f.name === "model-server-config.yaml") || r.files[0];
    const tabs = el("div", "tabs", r.files.map((f) => {
      const tab = el("button", "tab", [f.name]);
      tab.type = "button";
      tab.setAttribute("aria-pressed", String(f === file));
      tab.addEventListener("click", () => { state.file = f.name; renderSheet(); });
      return tab;
    }));

    const fact = (label, value, wide, group) => [el("div", ["card__fact", wide && "is-wide", group && "is-group-start"].filter(Boolean).join(" "), [el("dt", null, [label]), el("dd", null, [value])])];
    const list = el("dl", "card__facts card__facts--two", [
      ...fact(text("facts.publisher"), r.publisher),
      ...fact(text("facts.model"), link(text("sheet.modelCard"), r.modelUrl)),
      ...fact(text("columns.hardware"), hardwareName(r.hardware)),
      ...fact(text("columns.server"), serverName(r.server)),
      ...(r.image ? fact(text("facts.image"), el("code", null, [r.image]), true) : []),
      ...fact(text("columns.context"), facts.context ? text("facts.context", { count: facts.context.toLocaleString(app.locale) }) : text("facts.contextDefault")),
      ...fact(text("columns.tools"), yesNo(facts.tools)),
      ...fact(text("columns.reasoning"), yesNo(facts.reasoning)),
    ]);

    sheetContent.replaceChildren(
      el("div", "recipe-sheet__head", [
        el("p", "card__kind", [text("sheet.kind")]),
        el("h2", "card__title", [r.model]),
        el("p", "card__text", [text("where", { server: serverName(r.server), hardware: hardwareName(r.hardware) })]),
        list,
      ]),

      useThisRecipe(r),

      el("section", "recipe-files", [
        el("div", "recipe-files__top", [
          el("h3", "recipe-files__name", [text("sheet.files")]),
          link(text("sheet.github"), loadRecipes.recipeUrl(r.id)),
        ]),
        tabs,
        fileBlock(file),
      ]),
    );

    if (!r.loaded) loadRecipes.loadFiles(r).then(() => { if (r.loaded && r.id === state.selected) renderSheet(); });
  }

  function fileBlock(file) {
    if (!file) return el("p", "recipe-file-status", [text("sheet.filesNone")]);
    if (file.text !== null) return codeBlock(file.text, "code-block--file", file.name);
    return el("p", "recipe-file-status", [text(file.error ? "sheet.filesFailed" : "sheet.filesLoading")]);
  }

  function yesNo(on) {
    return app.mark(on, { yes: text("facts.yes"), no: text("facts.no"), word: true });
  }

  function useThisRecipe(r) {
    const env = [`HARDWARE_TARGET=${r.hardware}`, `MODEL_NAME=${r.model}`, `MODEL_ORG=${r.publisher}`, `MODEL_SERVER=${r.server}`].join("\n");
    return el("section", "recipe-use-panel", [
      el("h3", "recipe-files__name", [text("sheet.use.title")]),
      el("ol", "recipe-use", [
        el("li", null, [text("sheet.use.clone"), codeBlock(`git clone ${loadRecipes.repo}.git && cd ${repoName()}`)]),
        el("li", null, [text("sheet.use.setup"), codeBlock("./setup.sh")]),
        el("li", null, [text("sheet.use.select"), codeBlock(env)]),
        el("li", null, [text("sheet.use.start"), codeBlock("docker compose up -d")]),
      ]),
    ]);
  }

  function repoName() {
    return loadRecipes.repo.split("/").pop();
  }

  function setTip(node, kind, name, description) {
    node.dataset.tipKind = kind;
    node.dataset.tipName = name;
    node.dataset.tipText = description;
  }

  function codeBlock(content, modifier, name = "") {
    const copy = app.copyButton(() => content, { copy: text("sheet.copy"), copied: text("sheet.copied"), failed: text("sheet.copyFailed") });
    const pre = el("pre");
    if (/\.(ya?ml|toml)$|^\.env$/.test(name)) pre.append(...highlight(content));
    else pre.textContent = content;
    return el("div", `code-block ${modifier || ""}`.trim(), [pre, copy]);
  }

  function highlight(content) {
    return content.split("\n").flatMap((line, i) => {
      const parts = [];
      const key = line.match(/^(\s*-?\s*[\w.@-]+)(\s*[:=])/);
      let rest = line;
      if (key) { parts.push(el("span", "code-block__key", [key[1]]), key[2]); rest = line.slice(key[0].length); }
      const hash = rest.search(/(^|\s)#/);
      if (hash >= 0) parts.push(rest.slice(0, hash), el("span", "code-block__comment", [rest.slice(hash)]));
      else parts.push(rest);
      return i ? ["\n", ...parts] : parts;
    });
  }

  function link(label, href) {
    const a = el("a", "ext-link", [label, app.externalIcon()]);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }

  function unique(values) { return [...new Set(values)]; }

  function el(tag, className, children = []) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...children.filter(Boolean));
    return node;
  }
})();
