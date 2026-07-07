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
