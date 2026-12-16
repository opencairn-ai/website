// Recipe data. This file reads the model recipes from the opencairn-stack
// repository while the visitor reads the page. The site keeps no copy of them.
//
// Two hosts answer the requests:
//
// - api.github.com lists the files. It allows 60 requests per hour per address,
//   so the listing stays in sessionStorage for 30 minutes and then revalidates
//   with its ETag. GitHub does not count a 304 answer against the limit.
// - raw.githubusercontent.com serves the text of each file and caches it for
//   five minutes.
//
// If either request fails, the page retries the same file on cdn.jsdelivr.net.
// That mirror answers late, so use it only when the first host does not answer.
//
// A visitor who loads this page sends that visitor's IP address to GitHub.
window.CAIRN_RECIPES_SOURCE = (() => {
  "use strict";

  const REPO = "opencairn-ai/opencairn-stack";
  const BRANCH = "main";
  const LISTING = `https://api.github.com/repos/${REPO}/git/trees/${BRANCH}?recursive=1`;
  const RAW = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/`;
  const MIRROR = `https://cdn.jsdelivr.net/gh/${REPO}@${BRANCH}/`;
  const MIRROR_LISTING = `https://data.jsdelivr.com/v1/packages/gh/${REPO}@${BRANCH}?structure=flat`;

  const LIVE_FOR = 30 * 60 * 1000;
  const AT_ONCE = 8;
  const RECIPE_ROOT = "recipes/";
  const CONFIG = "model-server-config.yaml";
  const COMPOSE = "compose.yaml";
  const CONTEXT_KEYS = ["max-model-len", "context-length"];
  // Images a recipe does not set come from these files at the root of the stack.
  const SERVER_COMPOSE = { vllm: "docker/compose-vllm.yaml", sglang: "docker/compose-sglang.yaml" };
  const FILE_ORDER = ["README.md", "model.toml", CONFIG, COMPOSE, ".env"];

  const serverImages = new Map();

  load.repo = `https://github.com/${REPO}`;
  load.branch = BRANCH;
  load.loadFiles = loadFiles;
  load.recipeUrl = (id) => `${load.repo}/tree/${BRANCH}/${RECIPE_ROOT}${id}`;

  return load;

  // Returns every recipe. The files a table row shows are ready when this
  // returns. The other files of a recipe load when a visitor selects it.
  async function load() {
    const recipes = group(await listing());
    await limit(recipes, async (recipe) => {
      const config = file(recipe, CONFIG);
      if (!config) return;
      try {
        config.text = await read(config.path);
      } catch (error) {
        config.error = true;
        console.warn(`[recipes] No configuration for ${recipe.id}: ${error.message}`);
        return;
      }
      recipe.facts = facts(settings(config.text));
    });
    return recipes;
  }

  // Loads the text of every file of one recipe, so a tab shows text right away
  // and the copy button has something to copy.
  async function loadFiles(recipe) {
    const missing = recipe.files.filter((entry) => entry.text === null);
    await limit(missing, async (entry) => {
      try {
        entry.text = await read(entry.path);
      } catch (error) {
        entry.error = true;
        console.warn(`[recipes] Could not read ${entry.path}: ${error.message}`);
      }
    });
    const weights = file(recipe, "model.toml");
    if (weights && weights.text) recipe.modelUrl = weightUrls(weights.text)[0] || recipe.modelUrl;
    recipe.image = await image(recipe);
    recipe.loaded = true;
    return recipe;
  }

  // Paths of the files of every recipe, newest listing at most 30 minutes old.
  async function listing() {
    const cached = recall("cairn-recipes-listing");
    if (cached && Date.now() - cached.at < LIVE_FOR) return cached.paths;
    try {
      return await githubListing(cached);
    } catch (error) {
      console.warn(`[recipes] The GitHub listing failed, so the page asks jsDelivr: ${error.message}`);
      return mirrorListing();
    }
  }

  async function githubListing(cached) {
    const headers = { Accept: "application/vnd.github+json" };
    if (cached && cached.etag) headers["If-None-Match"] = cached.etag;
    const response = await fetch(LISTING, { headers });
    if (response.status === 304 && cached) {
      remember("cairn-recipes-listing", { ...cached, at: Date.now() });
      return cached.paths;
    }
    if (!response.ok) throw new Error(`listing ${response.status}`);
    const body = await response.json();
    if (body.truncated) throw new Error("listing truncated");
    const paths = (body.tree || []).filter((entry) => entry.type === "blob" && recipePath(entry.path)).map((entry) => entry.path);
    remember("cairn-recipes-listing", { at: Date.now(), etag: response.headers.get("etag"), paths });
    return paths;
  }

  async function mirrorListing() {
    const response = await fetch(MIRROR_LISTING);
    if (!response.ok) throw new Error(`mirror listing ${response.status}`);
    const body = await response.json();
    const paths = (body.files || []).map((entry) => String(entry.name).replace(/^\//, "")).filter(recipePath);
    if (!paths.length) throw new Error("mirror listing is empty");
    remember("cairn-recipes-listing", { at: Date.now(), etag: null, paths });
    return paths;
  }

  // Text of one file from the repository.
  async function read(path) {
    const key = `cairn-recipes-file:${path}`;
    const cached = recall(key);
    if (cached && Date.now() - cached.at < LIVE_FOR) return cached.text;
    const text = (await textFrom(RAW + path)) ?? (await textFrom(MIRROR + path));
    if (text === null) throw new Error(`no text for ${path}`);
    remember(key, { at: Date.now(), text });
    return text;
  }

  async function textFrom(url) {
    try {
      const response = await fetch(url);
      return response.ok ? await response.text() : null;
    } catch (error) {
      console.warn(`[recipes] ${url} did not answer: ${error.message}`);
      return null;
    }
  }

  // One recipe per directory under recipes/, in the order of the listing.
  function group(paths) {
    const recipes = new Map();
    for (const path of paths) {
      const parts = path.split("/");
      const [hardware, model, publisher, server] = parts.slice(1, 5);
      const name = parts.slice(5).join("/");
      const id = parts.slice(1, 5).join("/");
      if (!recipes.has(id)) {
        recipes.set(id, {
          id,
          hardware,
          model,
          publisher,
          server,
          facts: { context: null, tools: false, reasoning: false },
          image: null,
          loaded: false,
          modelUrl: `https://huggingface.co/${publisher}/${model}`,
          files: [],
        });
      }
      recipes.get(id).files.push({ name, path, text: null, error: false });
    }
    const all = [...recipes.values()];
    for (const recipe of all) recipe.files.sort((a, b) => fileRank(a.name) - fileRank(b.name) || a.name.localeCompare(b.name));
    return all;
  }

  // Known files first, in the order recipes/README.md gives, then other files.
  function fileRank(name) {
    const rank = FILE_ORDER.indexOf(name);
    return rank < 0 ? FILE_ORDER.length : rank;
  }

  function recipePath(path) {
    const parts = path.split("/");
    return path.startsWith(RECIPE_ROOT) && parts.length >= 6 && parts.slice(1, 5).every((part) => part !== "");
  }

  function file(recipe, name) {
    return recipe.files.find((entry) => entry.name === name);
  }

  // The image of a recipe, or the image the stack gives that model server.
  async function image(recipe) {
    const own = settings(file(recipe, COMPOSE)?.text || "").image;
    if (own) return own;
    const defaults = SERVER_COMPOSE[recipe.server];
    if (!defaults) return null;
    if (!serverImages.has(defaults)) {
      serverImages.set(defaults, read(defaults).then((text) => settings(text).image || null).catch(() => null));
    }
    return serverImages.get(defaults);
  }

  // What the table and the card show, read from the model server configuration.
  function facts(config) {
    return {
      context: number(first(config, CONTEXT_KEYS)),
      tools: config["enable-auto-tool-choice"] === "true" || Boolean(first(config, ["tool-call-parser"])),
      reasoning: Boolean(first(config, ["reasoning-parser"])),
    };
  }

  // Values of "key: value" lines and "key=value" lines. Comment lines and
  // sequence items do not count. The files of the stack use one level of keys.
  function settings(text) {
    const found = {};
    for (const line of String(text).split("\n")) {
      const match = line.match(/^\s*([\w.@-]+)\s*[:=]\s*(.*?)\s*$/);
      if (match) found[match[1]] = match[2].replace(/\s+#.*$/, "").trim();
    }
    return found;
  }

  // The url of each [[weights]] table in a model.toml file.
  function weightUrls(text) {
    const urls = [];
    let inWeights = false;
    for (const raw of String(text).split("\n")) {
      const line = raw.replace(/#.*$/, "").trim();
      if (line.startsWith("[")) {
        inWeights = line === "[[weights]]";
        continue;
      }
      const url = line.match(/^url\s*=\s*"([^"]+)"/);
      if (inWeights && url) urls.push(url[1]);
    }
    return urls;
  }

  function first(values, keys) {
    for (const key of keys) if (values[key]) return values[key];
    return null;
  }

  function number(value) {
    const parsed = Number(String(value ?? "").replace(/[,\s_]/g, ""));
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  }

  // Runs a task for each item, a few at a time, and waits for all of them.
  async function limit(items, task) {
    const queue = items.slice();
    const workers = Array.from({ length: Math.min(AT_ONCE, queue.length) }, async () => {
      while (queue.length) await task(queue.shift());
    });
    await Promise.all(workers);
  }

  function remember(key, value) {
    try { sessionStorage.setItem(key, JSON.stringify(value)); } catch {}
  }

  function recall(key) {
    try { return JSON.parse(sessionStorage.getItem(key) || "null"); } catch { return null; }
  }
})();
