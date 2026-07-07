# Portafolio Juan Alvarenga Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and publish a bilingual (ES/EN), single-page static portfolio site that showcases Juan Alvarenga's 4 GitHub projects in a catalog layout, plus grouped skills and contact info.

**Architecture:** Plain HTML/CSS/JS with ES modules, no build step, no runtime dependencies. Content and copy live in a single data module (`data.js`); pure functions in `render.js` turn that data into HTML strings; `i18n.js` holds language-selection/persistence logic; `main.js` wires it all to the DOM. Node's built-in test runner (`node --test`) unit-tests the three pure modules — Node is a dev-time tool only, never shipped to the browser.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript (ES modules), Node.js ≥ 18 (`node:test`, `node:assert/strict` — no npm packages).

## Global Constraints

- No "Sobre mí" section, no per-project images/screenshots, no live-demo links — excluded by explicit design decision.
- Spanish is the default language; the language toggle persists the user's choice in `localStorage`.
- No build step and no runtime dependencies for the shipped site. Node is used only to run tests (`node --test`); it is never bundled or deployed.
- Dark theme with a single accent color.
- All 4 project cards link to `https://github.com/JAAG2021/<repo>` — those repos must be public for the links to work. That is the user's responsibility and is out of scope for this plan (already discussed separately).

---

### Task 1: Data module (`data.js`)

**Files:**
- Create: `package.json`
- Create: `data.js`
- Test: `tests/data.test.js`

**Interfaces:**
- Produces: `PORTFOLIO_DATA` (named export) with shape:
  ```
  {
    profile: { name: string, tagline: { es: string, en: string } },
    contact: { emails: [string, string], linkedin: string, github: string },
    projects: [{ name: string, repo: string, stack: string[], description: { es: string, en: string } }],
    skills: [{ category: { es: string, en: string }, items: [{ es: string, en: string }] }]
  }
  ```
  Later tasks (`render.js`, `main.js`) consume exactly this shape.

- [ ] **Step 1: Write the failing test**

Create `tests/data.test.js`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { PORTFOLIO_DATA } from "../data.js";

test("profile has a name and a bilingual tagline", () => {
  assert.equal(PORTFOLIO_DATA.profile.name, "Juan Alvarenga");
  assert.ok(PORTFOLIO_DATA.profile.tagline.es);
  assert.ok(PORTFOLIO_DATA.profile.tagline.en);
});

test("contact has both emails, linkedin and github", () => {
  assert.deepEqual(PORTFOLIO_DATA.contact.emails, [
    "jaagsolutions@gmail.com",
    "inverjaag@gmail.com"
  ]);
  assert.match(PORTFOLIO_DATA.contact.linkedin, /^https:\/\/www\.linkedin\.com\//);
  assert.equal(PORTFOLIO_DATA.contact.github, "https://github.com/JAAG2021");
});

test("there are exactly 4 projects, each with a repo URL, stack and bilingual description", () => {
  assert.equal(PORTFOLIO_DATA.projects.length, 4);
  for (const project of PORTFOLIO_DATA.projects) {
    assert.ok(project.name);
    assert.match(project.repo, /^https:\/\/github\.com\/JAAG2021\//);
    assert.ok(Array.isArray(project.stack) && project.stack.length > 0);
    assert.ok(project.description.es);
    assert.ok(project.description.en);
  }
});

test("TRANSFORMER project is present with MQL5 stack", () => {
  const transformer = PORTFOLIO_DATA.projects.find((p) => p.name === "TRANSFORMER");
  assert.ok(transformer);
  assert.deepEqual(transformer.stack, ["MQL5"]);
});

test("skills has 4 categories, each with bilingual category label and items", () => {
  assert.equal(PORTFOLIO_DATA.skills.length, 4);
  for (const group of PORTFOLIO_DATA.skills) {
    assert.ok(group.category.es);
    assert.ok(group.category.en);
    assert.ok(Array.isArray(group.items) && group.items.length > 0);
    for (const item of group.items) {
      assert.ok(item.es);
      assert.ok(item.en);
    }
  }
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node --test tests/data.test.js`
Expected: FAIL — `Cannot find module '../data.js'` (file doesn't exist yet).

- [ ] **Step 3: Create `package.json`**

```json
{
  "name": "portafolio-juan-alvarenga",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "node --test tests/"
  }
}
```

- [ ] **Step 4: Write `data.js`**

```js
export const PORTFOLIO_DATA = {
  profile: {
    name: "Juan Alvarenga",
    tagline: {
      es: "Desarrollador full-stack, trading algorítmico e IA",
      en: "Full-stack developer, algorithmic trading & AI"
    }
  },
  contact: {
    emails: ["jaagsolutions@gmail.com", "inverjaag@gmail.com"],
    linkedin: "https://www.linkedin.com/in/juan-antonio-alvarenga-galindo-b609b4163",
    github: "https://github.com/JAAG2021"
  },
  projects: [
    {
      name: "TRANSFORMER",
      repo: "https://github.com/JAAG2021/TRANSFORMER",
      stack: ["MQL5"],
      description: {
        es: "Bot de trading algorítmico para MetaTrader, desarrollado en su lenguaje nativo MQL5.",
        en: "Algorithmic trading bot for MetaTrader, built in its native MQL5 language."
      }
    },
    {
      name: "KronosJaag",
      repo: "https://github.com/JAAG2021/KronosJaag",
      stack: ["Python", "FastAPI", "PyTorch", "MQL5", "Streamlit", "WebSockets", "Telegram Bot API"],
      description: {
        es: "Ecosistema de trading algorítmico con IA para MetaTrader 5: modelo de predicción de precios, servidor FastAPI, Expert Advisor MQL5 y dashboard de monitoreo en tiempo real.",
        en: "AI-driven algorithmic trading ecosystem for MetaTrader 5: price prediction model, FastAPI server, MQL5 Expert Advisor, and a real-time monitoring dashboard."
      }
    },
    {
      name: "jaagsolutions-paperclip",
      repo: "https://github.com/JAAG2021/jaagsolutions-paperclip",
      stack: ["Node.js", "React", "TypeScript"],
      description: {
        es: "Personalización y despliegue del orquestador de agentes de IA open-source \"Paperclip\" para uso interno en JAAG Solutions.",
        en: "Customization and deployment of the open-source AI agent orchestrator \"Paperclip\" for internal use at JAAG Solutions."
      }
    },
    {
      name: "lawyers-seguros-web",
      repo: "https://github.com/JAAG2021/lawyers-seguros-web",
      stack: ["React", "TanStack Start/Router", "Vite", "Tailwind CSS", "Radix UI"],
      description: {
        es: "Sitio web de marketing para un despacho de abogados/corredores de seguros, diseñado en Lovable y personalizado a nivel de código.",
        en: "Marketing website for a law firm / insurance brokerage, designed in Lovable and customized at the code level."
      }
    }
  ],
  skills: [
    {
      category: { es: "Frontend", en: "Frontend" },
      items: [
        { es: "React", en: "React" },
        { es: "Vite", en: "Vite" },
        { es: "Tailwind CSS", en: "Tailwind CSS" },
        { es: "TanStack Router/Start", en: "TanStack Router/Start" },
        { es: "Radix UI", en: "Radix UI" }
      ]
    },
    {
      category: { es: "Backend", en: "Backend" },
      items: [
        { es: "Python", en: "Python" },
        { es: "FastAPI", en: "FastAPI" },
        { es: "Node.js", en: "Node.js" },
        { es: "PyTorch", en: "PyTorch" },
        { es: "WebSockets", en: "WebSockets" },
        { es: "MQL5", en: "MQL5" }
      ]
    },
    {
      category: { es: "Marketing/Ads", en: "Marketing/Ads" },
      items: [
        { es: "Meta Ads (Facebook/Instagram)", en: "Meta Ads (Facebook/Instagram)" },
        { es: "Automatización de campañas", en: "Campaign automation" }
      ]
    },
    {
      category: { es: "Herramientas", en: "Tools" },
      items: [
        { es: "Git/GitHub", en: "Git/GitHub" },
        { es: "Streamlit", en: "Streamlit" },
        { es: "Telegram Bot API", en: "Telegram Bot API" },
        { es: "MetaTrader 5", en: "MetaTrader 5" },
        { es: "Lovable.dev", en: "Lovable.dev" },
        { es: "Claude Code", en: "Claude Code" }
      ]
    }
  ]
};
```

- [ ] **Step 5: Run the test to verify it passes**

Run: `node --test tests/data.test.js`
Expected: PASS — 5 tests, 0 failures.

- [ ] **Step 6: Commit**

```bash
git add package.json data.js tests/data.test.js
git commit -m "feat: add bilingual portfolio data module"
```

---

### Task 2: Language persistence (`i18n.js`)

**Files:**
- Create: `i18n.js`
- Test: `tests/i18n.test.js`

**Interfaces:**
- Produces: `getStoredLang(storage)`, `setStoredLang(storage, lang)`, `toggleLang(currentLang)`. `storage` is any object with `getItem(key)`/`setItem(key, value)` (matches the browser's `localStorage` API) — this indirection is what lets these functions run under `node --test` without a DOM.
- Consumes: nothing from Task 1.

- [ ] **Step 1: Write the failing test**

Create `tests/i18n.test.js`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { getStoredLang, setStoredLang, toggleLang } from "../i18n.js";

function createFakeStorage() {
  const store = new Map();
  return {
    getItem(key) {
      return store.has(key) ? store.get(key) : null;
    },
    setItem(key, value) {
      store.set(key, value);
    }
  };
}

test("getStoredLang defaults to 'es' when nothing is stored", () => {
  const storage = createFakeStorage();
  assert.equal(getStoredLang(storage), "es");
});

test("setStoredLang persists the value that getStoredLang then returns", () => {
  const storage = createFakeStorage();
  setStoredLang(storage, "en");
  assert.equal(getStoredLang(storage), "en");
});

test("getStoredLang ignores invalid stored values and falls back to 'es'", () => {
  const storage = createFakeStorage();
  storage.setItem("portfolio-lang", "fr");
  assert.equal(getStoredLang(storage), "es");
});

test("toggleLang flips between 'es' and 'en'", () => {
  assert.equal(toggleLang("es"), "en");
  assert.equal(toggleLang("en"), "es");
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node --test tests/i18n.test.js`
Expected: FAIL — `Cannot find module '../i18n.js'`.

- [ ] **Step 3: Write `i18n.js`**

```js
const STORAGE_KEY = "portfolio-lang";
const DEFAULT_LANG = "es";

export function getStoredLang(storage) {
  const value = storage.getItem(STORAGE_KEY);
  return value === "en" || value === "es" ? value : DEFAULT_LANG;
}

export function setStoredLang(storage, lang) {
  storage.setItem(STORAGE_KEY, lang);
}

export function toggleLang(currentLang) {
  return currentLang === "es" ? "en" : "es";
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `node --test tests/i18n.test.js`
Expected: PASS — 4 tests, 0 failures.

- [ ] **Step 5: Commit**

```bash
git add i18n.js tests/i18n.test.js
git commit -m "feat: add language persistence helpers"
```

---

### Task 3: HTML rendering (`render.js`)

**Files:**
- Create: `render.js`
- Test: `tests/render.test.js`

**Interfaces:**
- Produces: `projectCardHTML(project, lang)`, `projectsSectionHTML(projects, lang)`, `skillsSectionHTML(skillGroups, lang)`. `project`/`skillGroups` match the `PORTFOLIO_DATA.projects`/`PORTFOLIO_DATA.skills` shapes from Task 1; `lang` is `"es"` or `"en"`.
- Consumes: nothing directly (tests use inline fixtures matching Task 1's shape); `main.js` (Task 4) will pass it real `PORTFOLIO_DATA` values.

- [ ] **Step 1: Write the failing test**

Create `tests/render.test.js`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { projectCardHTML, projectsSectionHTML, skillsSectionHTML } from "../render.js";

test("projectCardHTML renders the Spanish description, stack badges and repo link", () => {
  const project = {
    name: "Demo",
    repo: "https://github.com/JAAG2021/demo",
    stack: ["Python", "FastAPI"],
    description: { es: "Descripción de prueba.", en: "Test description." }
  };
  const html = projectCardHTML(project, "es");
  assert.match(html, /Descripción de prueba\./);
  assert.match(html, /href="https:\/\/github\.com\/JAAG2021\/demo"/);
  assert.match(html, /<span class="badge">Python<\/span>/);
  assert.match(html, /Ver en GitHub/);
});

test("projectCardHTML renders the English description and label when lang is en", () => {
  const project = {
    name: "Demo",
    repo: "https://github.com/JAAG2021/demo",
    stack: ["Python"],
    description: { es: "Descripción de prueba.", en: "Test description." }
  };
  const html = projectCardHTML(project, "en");
  assert.match(html, /Test description\./);
  assert.match(html, /View on GitHub/);
});

test("projectsSectionHTML renders one card per project", () => {
  const projects = [
    { name: "A", repo: "https://x/a", stack: ["X"], description: { es: "a", en: "a" } },
    { name: "B", repo: "https://x/b", stack: ["Y"], description: { es: "b", en: "b" } }
  ];
  const html = projectsSectionHTML(projects, "es");
  assert.equal((html.match(/<article class="project-card">/g) || []).length, 2);
});

test("skillsSectionHTML groups items under translated category labels", () => {
  const groups = [
    {
      category: { es: "Herramientas", en: "Tools" },
      items: [
        { es: "Git", en: "Git" },
        { es: "Docker", en: "Docker" }
      ]
    }
  ];
  const es = skillsSectionHTML(groups, "es");
  const en = skillsSectionHTML(groups, "en");
  assert.match(es, /<h3>Herramientas<\/h3>/);
  assert.match(en, /<h3>Tools<\/h3>/);
  assert.match(es, /<li>Git<\/li>/);
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node --test tests/render.test.js`
Expected: FAIL — `Cannot find module '../render.js'`.

- [ ] **Step 3: Write `render.js`**

```js
export function projectCardHTML(project, lang) {
  const stackBadges = project.stack
    .map((tech) => `<span class="badge">${tech}</span>`)
    .join("");
  const viewLabel = lang === "en" ? "View on GitHub" : "Ver en GitHub";
  return `
    <article class="project-card">
      <h3>${project.name}</h3>
      <p>${project.description[lang]}</p>
      <div class="badges">${stackBadges}</div>
      <a class="repo-link" href="${project.repo}" target="_blank" rel="noopener noreferrer">${viewLabel}</a>
    </article>
  `.trim();
}

export function projectsSectionHTML(projects, lang) {
  return projects.map((project) => projectCardHTML(project, lang)).join("\n");
}

export function skillsSectionHTML(skillGroups, lang) {
  return skillGroups
    .map((group) => {
      const items = group.items.map((item) => `<li>${item[lang]}</li>`).join("");
      return `
        <div class="skill-group">
          <h3>${group.category[lang]}</h3>
          <ul>${items}</ul>
        </div>
      `.trim();
    })
    .join("\n");
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `node --test tests/render.test.js`
Expected: PASS — 4 tests, 0 failures.

- [ ] **Step 5: Run the full suite**

Run: `node --test tests/`
Expected: PASS — 13 tests total (5 from Task 1 + 4 from Task 2 + 4 from Task 3), 0 failures.

- [ ] **Step 6: Commit**

```bash
git add render.js tests/render.test.js
git commit -m "feat: add HTML rendering for project cards and skills"
```

---

### Task 4: Page integration (`index.html`, `styles.css`, `main.js`)

**Files:**
- Create: `index.html`
- Create: `styles.css`
- Create: `main.js`

**Interfaces:**
- Consumes: `PORTFOLIO_DATA` from `data.js` (Task 1); `projectsSectionHTML`, `skillsSectionHTML` from `render.js` (Task 3); `getStoredLang`, `setStoredLang`, `toggleLang` from `i18n.js` (Task 2).
- Produces: the working page — no further tasks consume this one programmatically.

This task has no automated test (it's DOM wiring and visual styling, not pure logic) — it's verified by loading the page in a real browser, per the checklist in Step 5.

- [ ] **Step 1: Write `index.html`**

```html
<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Juan Alvarenga — Portafolio</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="site-header">
    <div class="header-content">
      <h1>Juan Alvarenga</h1>
      <p id="tagline" class="tagline"></p>
    </div>
    <div class="header-actions">
      <button id="lang-toggle" class="lang-toggle" type="button">ES / EN</button>
      <nav class="contact-icons">
        <a href="mailto:jaagsolutions@gmail.com" aria-label="Email">✉</a>
        <a href="https://www.linkedin.com/in/juan-antonio-alvarenga-galindo-b609b4163" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
        <a href="https://github.com/JAAG2021" target="_blank" rel="noopener noreferrer" aria-label="GitHub">GH</a>
      </nav>
    </div>
  </header>

  <main>
    <section id="projects" class="section">
      <h2>Proyectos</h2>
      <div id="projects-grid" class="projects-grid"></div>
    </section>

    <section id="skills" class="section">
      <h2>Habilidades</h2>
      <div id="skills-grid" class="skills-grid"></div>
    </section>

    <section id="contact" class="section">
      <h2>Contacto</h2>
      <div class="contact-buttons">
        <a href="mailto:jaagsolutions@gmail.com" class="contact-button">jaagsolutions@gmail.com</a>
        <a href="mailto:inverjaag@gmail.com" class="contact-button">inverjaag@gmail.com</a>
        <a href="https://www.linkedin.com/in/juan-antonio-alvarenga-galindo-b609b4163" target="_blank" rel="noopener noreferrer" class="contact-button">LinkedIn</a>
        <a href="https://github.com/JAAG2021" target="_blank" rel="noopener noreferrer" class="contact-button">GitHub</a>
      </div>
    </section>
  </main>

  <script type="module" src="main.js"></script>
</body>
</html>
```

- [ ] **Step 2: Write `styles.css`**

```css
:root {
  --bg: #0a0a0f;
  --bg-elevated: #14141c;
  --text: #e6e6f0;
  --text-muted: #9a9ab0;
  --accent: #7c5cff;
  --border: #26263a;
  --font-body: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-mono: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  line-height: 1.5;
}

.site-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 2rem 1.5rem;
  border-bottom: 1px solid var(--border);
}

.site-header h1 {
  margin: 0;
  font-size: 1.75rem;
}

.tagline {
  margin: 0.25rem 0 0;
  color: var(--text-muted);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.lang-toggle {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text);
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  cursor: pointer;
  font-family: var(--font-mono);
}

.lang-toggle:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.contact-icons {
  display: flex;
  gap: 0.75rem;
}

.contact-icons a {
  color: var(--text-muted);
  text-decoration: none;
}

.contact-icons a:hover {
  color: var(--accent);
}

main {
  max-width: 1080px;
  margin: 0 auto;
  padding: 2rem 1.5rem 4rem;
}

.section {
  margin-bottom: 3rem;
}

.section h2 {
  font-size: 1.25rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  margin-bottom: 1.25rem;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.25rem;
}

.project-card {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 1.25rem;
  transition: border-color 0.15s ease;
}

.project-card:hover {
  border-color: var(--accent);
}

.project-card h3 {
  margin: 0 0 0.5rem;
}

.badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0.75rem 0;
}

.badge {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  background: rgba(124, 92, 255, 0.12);
  color: var(--accent);
  padding: 0.15rem 0.5rem;
  border-radius: 4px;
}

.repo-link {
  display: inline-block;
  margin-top: 0.5rem;
  color: var(--accent);
  text-decoration: none;
  font-weight: 600;
}

.repo-link:hover {
  text-decoration: underline;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1.25rem;
}

.skill-group h3 {
  margin: 0 0 0.5rem;
  font-size: 1rem;
}

.skill-group ul {
  list-style: none;
  margin: 0;
  padding: 0;
  color: var(--text-muted);
}

.skill-group li {
  padding: 0.15rem 0;
}

.contact-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.contact-button {
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 0.5rem 1rem;
  color: var(--text);
  text-decoration: none;
}

.contact-button:hover {
  border-color: var(--accent);
  color: var(--accent);
}
```

- [ ] **Step 3: Write `main.js`**

```js
import { PORTFOLIO_DATA } from "./data.js";
import { projectsSectionHTML, skillsSectionHTML } from "./render.js";
import { getStoredLang, setStoredLang, toggleLang } from "./i18n.js";

function render(lang) {
  document.documentElement.lang = lang;
  document.getElementById("tagline").textContent = PORTFOLIO_DATA.profile.tagline[lang];
  document.getElementById("projects-grid").innerHTML = projectsSectionHTML(PORTFOLIO_DATA.projects, lang);
  document.getElementById("skills-grid").innerHTML = skillsSectionHTML(PORTFOLIO_DATA.skills, lang);
  document.getElementById("lang-toggle").textContent = lang === "es" ? "ES / EN" : "EN / ES";
}

function init() {
  let currentLang = getStoredLang(window.localStorage);
  render(currentLang);

  document.getElementById("lang-toggle").addEventListener("click", () => {
    currentLang = toggleLang(currentLang);
    setStoredLang(window.localStorage, currentLang);
    render(currentLang);
  });
}

document.addEventListener("DOMContentLoaded", init);
```

- [ ] **Step 4: Start a local static server**

ES modules are blocked by CORS when opened directly via `file://`, so serve the folder over HTTP:

Run: `py -m http.server 5500` (or `python -m http.server 5500` / `npx serve .` if that's unavailable)
Then open: `http://localhost:5500`

- [ ] **Step 5: Verify manually in the browser**

Check each of the following and fix `main.js`/`styles.css` if any fail:

1. Header shows "Juan Alvarenga" and the Spanish tagline underneath it.
2. The "Proyectos" grid shows exactly 4 cards (TRANSFORMER, KronosJaag, jaagsolutions-paperclip, lawyers-seguros-web), each with its description, tech badges, and a "Ver en GitHub" link that opens the correct repo URL in a new tab.
3. The "Habilidades" section shows 4 grouped categories (Frontend, Backend, Marketing/Ads, Herramientas) with the expected items.
4. The "Contacto" section shows both email buttons, LinkedIn, and GitHub, each with the correct `href`.
5. Click "ES / EN": all text (tagline, project descriptions, "Ver en GitHub" → "View on GitHub", skill category labels) switches to English, and the button label flips to "EN / ES".
6. Reload the page: the language you last selected is still active (localStorage persisted it).
7. Narrow the browser window to a mobile width: the grids reflow to a single column with no horizontal scrollbar.

- [ ] **Step 6: Commit**

```bash
git add index.html styles.css main.js
git commit -m "feat: wire portfolio data into the page with language toggle"
```

---

### Task 5: Publish the repo and deploy

This task is account/infrastructure setup, not code — it needs a human for the interactive steps (`gh auth login` and the Vercel/Netlify dashboard). If this plan is executed by a subagent, it should stop and hand these steps back to the user rather than attempting them unattended.

**Files:**
- Create: `README.md`

- [ ] **Step 1: Write `README.md`**

```markdown
# Juan Alvarenga — Portafolio

Sitio de una sola página, bilingüe (ES/EN), que exhibe mis proyectos publicados en GitHub.

## Desarrollo local

No hay build step. Para previsualizar:

\`\`\`bash
py -m http.server 5500
# abrir http://localhost:5500
\`\`\`

## Tests

\`\`\`bash
node --test tests/
\`\`\`
```

- [ ] **Step 2: Commit the README**

```bash
git add README.md
git commit -m "docs: add project README"
```

- [ ] **Step 3: Authenticate the GitHub CLI (human step)**

Run: `gh auth login` and follow the prompts (this cannot be automated — it requires an interactive login or browser confirmation).

- [ ] **Step 4: Create the GitHub repo and push**

Run: `gh repo create portafolio-juan-alvarenga --public --source=. --remote=origin --push`
Expected: the command prints the new repo URL, and `git remote -v` shows `origin` pointing at `https://github.com/JAAG2021/portafolio-juan-alvarenga`.

- [ ] **Step 5: Connect the repo to Vercel or Netlify (human step)**

In the Vercel or Netlify dashboard, import the `portafolio-juan-alvarenga` GitHub repo as a new project. No build command and no output directory override are needed — it's a static site served from the repo root.

- [ ] **Step 6: Verify the live URL**

Open the deployed URL and re-run the Task 4, Step 5 checklist against it (all 7 checks) to confirm the deployed site matches the local one.
