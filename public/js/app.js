(() => {
  "use strict";

  const ALL_COPY = window.CAIRN_COPY || {};
  const LANGUAGES = ["en", "fr"];
  const LOCALES = { en: "en", fr: "fr-CA" };
  const DEFAULT_LANGUAGE = "en";
  const LANGUAGE_KEY = "cairn-language";

  const lang = pickLanguage();
  const copy = ALL_COPY[lang] || ALL_COPY[DEFAULT_LANGUAGE];
  if (!copy) {
    console.error("[copy] No copy file loaded. Check copy/en.js for a syntax error.");
    return;
  }

  const page = document.body.dataset.page;
  const diagram = document.getElementById("architecture");
  const entries = new Map();

  const SHEET_QUERY = matchMedia("(min-width: 901px) and (min-aspect-ratio: 1/1)");
  const usesSheet = () => Boolean(document.getElementById("stack-sheet")) && SHEET_QUERY.matches;

  function setUpCard(card, { closeLabel, onClose }) {
    const close = document.createElement("button");
    close.type = "button";
    close.className = "card__close";
    close.setAttribute("aria-label", closeLabel);
    close.title = closeLabel;
    close.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.758 17.243 12 12m5.243-5.243L12 12m0 0L6.758 6.757M12 12l5.243 5.243"/></svg>';
    close.addEventListener("click", onClose);
    const content = document.createElement("div");
    content.className = "card__content";
    content.setAttribute("aria-live", "polite");
    card.replaceChildren(close, content);
    return content;
  }

  function make(tag, className, children = []) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.append(...children.filter(Boolean));
    return node;
  }

  function strokeIcon(d, className) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", className);
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", d);
    svg.append(path);
    return svg;
  }

  const CHECK = "M5 12.5 10 17.5 19.5 7";
  const CROSS = "M7 7l10 10M17 7 7 17";

  function mark(on, { yes, no, word = false }) {
    const label = on ? yes : no;
    return make("span", `mark${word ? " card__yesno" : ""}${on ? " is-on" : ""}`, [
      strokeIcon(on ? CHECK : CROSS, "mark__icon"),
      word ? label : make("span", "sr-only", [label]),
    ]);
  }

  function copyButton(getText, { copy, copied, failed }) {
    const word = make("span", null, [copy]);
    const button = make("button", "copy-button", [strokeIcon("M9 9h10v10H9zM5 15V5h10", "copy-button__icon"), word]);
    button.type = "button";
    let reset = null;
    button.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(getText()); word.textContent = copied; }
      catch { word.textContent = failed; }
      clearTimeout(reset);
      reset = setTimeout(() => { word.textContent = copy; }, 1600);
    });
    return button;
  }

  let reopenFilter = null;
  function filterMenu({ id, name, nameText, all, options, value, multiple = false, onChange }) {
    const items = [{ id: "", label: all }, ...options];
    const ticked = multiple ? value : (value ? [value] : []);
    const chosen = options.filter((option) => ticked.includes(option.id));
    const isSelected = (item) => (item.id ? ticked.includes(item.id) : !ticked.length);
    let active = reopenFilter && reopenFilter.id === id ? reopenFilter.active : Math.max(0, items.findIndex(isSelected));

    const list = make("ul", `filter-menu${multiple ? " filter-menu--multiple" : ""}`, [
      make("li", "filter-menu__label", [name]),
      ...items.map((item, index) => {
        const selected = isSelected(item);
        const box = multiple && item.id && make("span", `filter-menu__box${selected ? " is-ticked" : ""}`, [selected && strokeIcon(CHECK, "filter-menu__tick")]);
        const option = make("li", "filter-menu__item", [box, item.label, selected && !multiple && strokeIcon(CHECK, "filter-menu__check")]);
        option.id = `${id}-${index}`;
        option.setAttribute("role", "option");
        option.setAttribute("aria-selected", String(selected));
        option.addEventListener("click", () => choose(index));
        option.addEventListener("pointermove", () => setActive(index));
        return option;
      }),
    ]);
    list.id = `${id}-list`;
    list.hidden = true;
    list.setAttribute("role", "listbox");
    list.setAttribute("aria-label", name);
    if (multiple) list.setAttribute("aria-multiselectable", "true");
    list.firstChild.setAttribute("role", "presentation");
    list.addEventListener("pointerdown", (event) => event.preventDefault());

    const shown = chosen.length ? `${chosen[0].label}${chosen.length > 1 ? ` (+${chosen.length - 1})` : ""}` : all;
    const button = make("button", "filter-pill", [
      make("span", "filter-pill__name", [nameText]),
      make("span", "filter-pill__value", [shown]),
      strokeIcon("m6 9 6 6 6-6", "filter-pill__caret"),
    ]);
    button.type = "button";
    button.id = id;
    button.dataset.chosen = String(chosen.length > 0);
    button.setAttribute("role", "combobox");
    button.setAttribute("aria-haspopup", "listbox");
    button.setAttribute("aria-controls", list.id);
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", `${name}: ${chosen.length ? chosen.map((option) => option.label).join(", ") : all}`);

    const optionNodes = () => [...list.querySelectorAll('[role="option"]')];
    const isOpen = () => !list.hidden;
    function setActive(index) {
      active = (index + items.length) % items.length;
      optionNodes().forEach((option, i) => option.classList.toggle("is-active", i === active));
      button.setAttribute("aria-activedescendant", optionNodes()[active].id);
      optionNodes()[active].scrollIntoView({ block: "nearest" });
    }
    function open() { list.hidden = false; button.setAttribute("aria-expanded", "true"); setActive(active); }
    function close() { list.hidden = true; button.setAttribute("aria-expanded", "false"); button.removeAttribute("aria-activedescendant"); }
    function choose(index) {
      const itemId = items[index].id;
      const next = !multiple ? itemId : !itemId ? [] : ticked.includes(itemId) ? ticked.filter((t) => t !== itemId) : [...ticked, itemId];
      reopenFilter = multiple ? { id, active: index } : null;
      onChange(next);
      const again = document.getElementById(id);
      if (again) { again.focus(); if (reopenFilter) again.dispatchEvent(new CustomEvent("filter-reopen")); }
      reopenFilter = null;
    }

    button.addEventListener("click", () => (isOpen() ? close() : open()));
    button.addEventListener("filter-reopen", open);
    button.addEventListener("blur", close);
    button.addEventListener("keydown", (event) => {
      const { key } = event;
      if (key === "Escape") { if (isOpen()) { event.preventDefault(); close(); } return; }
      if (key === "Tab") return;
      if (key === "ArrowDown" || key === "ArrowUp" || key === "Home" || key === "End") {
        event.preventDefault();
        if (!isOpen()) return open();
        return setActive(key === "ArrowDown" ? active + 1 : key === "ArrowUp" ? active - 1 : key === "Home" ? 0 : items.length - 1);
      }
      if (key === "Enter" || key === " ") { event.preventDefault(); return isOpen() ? choose(active) : open(); }
      if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
        const order = items.map((_, i) => (active + 1 + i) % items.length);
        const match = order.find((i) => items[i].label.toLowerCase().startsWith(key.toLowerCase()));
        if (match !== undefined) { if (!isOpen()) open(); setActive(match); }
      }
    });
    return make("div", "filter", [button, list]);
  }

  window.CAIRN_APP = { t, locale: LOCALES[lang], externalIcon, entries: () => entries, sheetQuery: SHEET_QUERY, setUpCard, filterMenu, mark, copyButton };

  renderPage();
  setUpTheme();
  setUpMenu();
  if (diagram) {
    renderDiagram();
    setUpTooltips();
  }

  function pickLanguage() {
    const requested = new URLSearchParams(location.search).get("lang");
    if (LANGUAGES.includes(requested) && ALL_COPY[requested]) {
      remember(LANGUAGE_KEY, requested);
      return requested;
    }
    const saved = recall(LANGUAGE_KEY);
    if (LANGUAGES.includes(saved) && ALL_COPY[saved]) return saved;
    const preferred = (navigator.languages || [navigator.language || ""])
      .map((tag) => tag.slice(0, 2).toLowerCase())
      .find((code) => LANGUAGES.includes(code) && ALL_COPY[code]);
    return preferred || DEFAULT_LANGUAGE;
  }

  function remember(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }

  function recall(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function lookup(source, path) {
    return path.split(".").reduce((node, key) => (node == null ? undefined : node[key]), source);
  }

  function t(path, { optional = false } = {}) {
    const value = lookup(copy, path);
    if (value !== undefined) return value;
    const fallback = lookup(ALL_COPY[DEFAULT_LANGUAGE], path);
    if (fallback !== undefined) {
      console.warn(`[copy] "${path}" is missing from copy/${lang}.js; showing the English text.`);
      return fallback;
    }
    if (!optional) console.warn(`[copy] "${path}" is missing from the copy files.`);
    return "";
  }

  function renderPage() {
    document.documentElement.lang = LOCALES[lang];
    const title = page === "stack" ? t("meta.title") : t("meta.pageTitle").replace("{page}", t(`nav.${page}`));
    document.title = title;
    setContent('meta[name="description"]', t("meta.description"));
    setContent('meta[property="og:title"]', title);
    setContent('meta[property="og:description"]', t("meta.description"));

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && lang !== DEFAULT_LANGUAGE) {
      const url = new URL(canonical.href);
      url.searchParams.set("lang", lang);
      canonical.href = url.href;
    }

    for (const node of document.querySelectorAll("[data-text]")) setText(node, t(node.dataset.text));
    for (const node of document.querySelectorAll("[data-href]")) node.href = t(node.dataset.href);
    for (const node of document.querySelectorAll("[data-aria-label]")) {
      node.setAttribute("aria-label", t(node.dataset.ariaLabel));
    }

    for (const link of document.querySelectorAll(".lang a")) link.hidden = link.hreflang === LOCALES[lang];

    renderNav();

    const goalPoints = document.getElementById("goal-points");
    if (goalPoints) {
      goalPoints.replaceChildren(
        ...(t("intro.points") || []).map((point) =>
          el("li", "goal__point", [
            el("span", "goal__point-title", point.title),
            el("span", "goal__point-text", point.text),
          ])
        )
      );
    }

    const brand = document.getElementById("collaboration");
    if (brand) {
      const logoLink = (key) => {
        const link = el("a", "footer-brand__logo");
        link.href = t(`footer.${key}.url`);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", t(`footer.${key}.name`));
        return link;
      };
      const image = (file, width, height) => {
        const img = document.createElement("img");
        img.src = `assets/hello/${file}`;
        img.alt = "";
        img.width = width;
        img.height = height;
        return img;
      };
      const mozilla = logoLink("mozilla");
      mozilla.classList.add("footer-brand__mozilla");
      mozilla.append(image("footer-mozilla.svg", 87.992, 21.05));
      const mila = logoLink("mila");
      mila.classList.add("footer-brand__mila");
      const mark = image("footer-mila-mark.svg", 19.249, 18.756);
      const word = image("footer-mila-word.svg", 42.568, 18.755);
      mark.classList.add("footer-brand__mila-mark");
      word.classList.add("footer-brand__mila-word");
      mila.append(mark, word);

      const logos = el("span", "footer-logos");
      logos.append(mozilla, el("span", "footer-brand__x", "x"), mila);

      brand.className = `footer-brand footer-brand--${lang}`;
      brand.setAttribute("role", "group");
      brand.setAttribute("aria-label", footerText());
      brand.replaceChildren(
        el("span", "footer-brand__a", t("footer.a")),
        logos,
        el("span", "footer-brand__role", t("footer.role"))
      );
    }
  }

  function setUpMenu() {
    const header = document.querySelector(".site-header");
    const nav = header && header.querySelector(".site-nav");
    if (!nav) return;
    nav.id = nav.id || "site-nav";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "menu-toggle";
    button.setAttribute("aria-label", t("nav.menu"));
    button.setAttribute("aria-controls", nav.id);
    button.setAttribute("aria-expanded", "false");
    button.innerHTML = '<svg class="menu-toggle__open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><svg class="menu-toggle__close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
    const setOpen = (open) => {
      header.classList.toggle("is-menu-open", open);
      button.setAttribute("aria-expanded", String(open));
    };
    button.addEventListener("click", () => setOpen(!header.classList.contains("is-menu-open")));
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !header.classList.contains("is-menu-open")) return;
      event.preventDefault();
      setOpen(false);
      button.focus();
    });
    header.querySelector(".codename").after(button);
    header.classList.add("has-menu");
  }

  function renderNav() {
    const nav = document.querySelector(".site-nav");
    const explicit = new URLSearchParams(location.search).has("lang");
    for (const link of document.querySelectorAll("a[data-page]")) {
      let href = link.getAttribute("href");
      if (href === "./" && location.protocol === "file:") href = "index.html";
      if (explicit) href += `?lang=${lang}`;
      link.setAttribute("href", href);
    }
    if (!nav) return;
    const current = nav.querySelector(`a[data-page="${page}"]`);
    if (!current) return;
    current.setAttribute("aria-current", "page");
    const reveal = () => {
      const tab = current.getBoundingClientRect();
      const row = nav.getBoundingClientRect();
      const gutter = parseFloat(getComputedStyle(nav).paddingRight);
      nav.scrollLeft += Math.max(0, tab.right - row.right + gutter);
    };
    reveal();
    if (document.fonts) document.fonts.ready.then(reveal);
  }

  function setText(node, text) {
    const italic = (part) => part.split(/_([^_]+)_/).map((piece, i) => (i % 2 ? el("em", null, piece) : piece));
    node.replaceChildren(...text.split(/\*([^*]+)\*/).flatMap((part, i) => (i % 2 ? [el("mark", "hl", part)] : italic(part))));
  }

  function setContent(selector, value) {
    const node = document.querySelector(selector);
    if (node) node.setAttribute("content", value);
  }

  function footerText() {
    return t("footer.collaboration").replace(/\{(\w+)\}/g, (_, key) => t(`footer.${key}.name`));
  }

  function setUpTheme() {
    const button = document.getElementById("theme-toggle");
    const themeColor = document.querySelector('meta[name="theme-color"]');

    function apply(theme) {
      document.documentElement.dataset.theme = theme;
      const label = t(theme === "dark" ? "header.themeToLight" : "header.themeToDark");
      button.setAttribute("aria-label", label);
      button.title = label;
      if (themeColor) themeColor.content = getComputedStyle(document.body).backgroundColor;
    }

    apply(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    button.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      apply(next);
      try { sessionStorage.setItem("cairn-theme", next); } catch (error) {}
    });
  }

  function renderDiagram() {
    for (const node of diagram.querySelectorAll("[data-copy]")) {
      const key = `stack.${node.dataset.copy}`;
      const entry = {
        kind: kindOf(node),
        name: t(`${key}.name`),
        detail: t(`${key}.detail`, { optional: true }),
        tooltip: t(`${key}.tooltip`),
      };

      const label = el("span", "label", [el("span", "label__name", entry.name)]);
      if (entry.detail) label.append(el("span", "label__detail", entry.detail));
      label.append(el("span", "sr-only", `. ${entry.tooltip}`));

      node.prepend(label);
      node.tabIndex = 0;
      entries.set(node, entry);
    }
  }

  function kindOf(node) {
    if (node.classList.contains("local-api")) return "endpoint";
    if (node.classList.contains("comp")) return "component";
    if (node.classList.contains("layer--cross")) return "crossCutting";
    if (node.classList.contains("layer")) return "layer";
    return "boundary";
  }

  function setUpTooltips() {
    const tip = document.getElementById("tip");
    const tipKind = tip.querySelector(".tip__kind");
    const tipName = tip.querySelector(".tip__name");
    const tipText = tip.querySelector(".tip__text");
    let active = null;

    const sheetQuery = matchMedia("(max-width: 640px), (max-height: 500px)");
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

    const targetOf = (event) => (event.target instanceof Element ? event.target.closest("[data-copy]") : null);

    function show(node) {
      if (usesSheet()) return hide();
      if (!node) return hide();
      if (node === active) return;
      if (active) active.classList.remove("is-active");
      active = node;
      node.classList.add("is-active");

      const entry = entries.get(node);
      tipKind.textContent = t(`diagram.kinds.${entry.kind}`);
      tipName.textContent = entry.name;
      tipText.textContent = entry.tooltip;
      place(node);
      tip.classList.add("is-visible");
    }

    function hide() {
      if (active) active.classList.remove("is-active");
      active = null;
      tip.classList.remove("is-visible");
    }

    function place(node) {
      const anchor = node.classList.contains("layer") ? node.querySelector(":scope > .label") : node;
      if (sheetQuery.matches) {
        tip.classList.add("tip--sheet");
        tip.style.transform = "";
        return;
      }
      tip.classList.remove("tip--sheet");

      const box = anchor.getBoundingClientRect();
      const viewportWidth = document.documentElement.clientWidth;
      const viewportHeight = document.documentElement.clientHeight;
      const margin = 8;
      const gap = 8;

      tip.style.transform = "translate(0, 0)";
      const { width, height } = tip.getBoundingClientRect();

      let top = box.top - height - gap;
      if (top < margin) top = box.bottom + gap;
      top = Math.max(margin, Math.min(top, viewportHeight - height - margin));

      let left = box.left + box.width / 2 - width / 2;
      left = Math.max(margin, Math.min(left, viewportWidth - width - margin));

      tip.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
    }

    function revealAboveSheet(node) {
      const anchor = node.classList.contains("layer") ? node.querySelector(":scope > .label") : node;
      const panelTop = document.documentElement.clientHeight - tip.offsetHeight;
      const covered = anchor.getBoundingClientRect().bottom - panelTop + 12;
      if (covered > 0) window.scrollBy({ top: covered, behavior: reducedMotion.matches ? "auto" : "smooth" });
    }

    diagram.addEventListener("pointerover", (event) => {
      if (event.pointerType !== "touch") show(targetOf(event));
    });
    diagram.addEventListener("pointerleave", (event) => {
      if (event.pointerType !== "touch") hide();
    });

    diagram.addEventListener("click", (event) => {
      tapping = false;
      const node = targetOf(event);
      show(node);
      if (node && sheetQuery.matches) setTimeout(() => revealAboveSheet(node), 0);
    });

    let tapping = false;
    diagram.addEventListener("pointerdown", (event) => { tapping = event.pointerType === "touch"; });
    diagram.addEventListener("pointercancel", () => { tapping = false; });
    document.addEventListener("click", (event) => {
      if (!diagram.contains(event.target)) hide();
    });

    diagram.addEventListener("focusin", (event) => {
      if (!tapping) show(targetOf(event));
    });
    diagram.addEventListener("focusout", (event) => {
      if (!diagram.contains(event.relatedTarget)) hide();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") hide();
    });
    const hideUnlessSheet = () => { if (!sheetQuery.matches) hide(); };
    window.addEventListener("scroll", hideUnlessSheet, { passive: true });
    window.addEventListener("resize", hideUnlessSheet);
  }

  function el(tag, className, children) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (children != null) node.append(...[].concat(children));
    return node;
  }

  function externalIcon() {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "ext-link__icon");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    for (const d of ["M7 17 17 7", "M7 7h10v10"]) {
      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", d);
      svg.append(path);
    }
    return svg;
  }
})();
