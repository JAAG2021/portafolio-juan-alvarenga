import { test } from "node:test";
import assert from "node:assert/strict";
import {
  projectCardHTML,
  projectsSectionHTML,
  consultingCardHTML,
  consultingSectionHTML,
  skillsSectionHTML
} from "../render.js";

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

test("consultingCardHTML renders sector, service badges and a 'case study' tag when there is no link", () => {
  const item = {
    name: "Cliente X",
    sector: { es: "Correduría de seguros", en: "Insurance brokerage" },
    services: ["Meta Ads", "HubSpot CRM"],
    description: { es: "Campaña multicanal.", en: "Multichannel campaign." },
    link: null
  };
  const es = consultingCardHTML(item, "es");
  assert.match(es, /<article class="consulting-card">/);
  assert.match(es, /<p class="sector">Correduría de seguros<\/p>/);
  assert.match(es, /<span class="badge">Meta Ads<\/span>/);
  assert.match(es, /Campaña multicanal\./);
  assert.match(es, /<span class="case-tag">Caso de estudio<\/span>/);
  assert.doesNotMatch(es, /repo-link/);

  const en = consultingCardHTML(item, "en");
  assert.match(en, /Insurance brokerage/);
  assert.match(en, /Case study/);
});

test("consultingCardHTML renders a project link when link is present", () => {
  const item = {
    name: "Óptica Lumina",
    sector: { es: "E-commerce", en: "E-commerce" },
    services: ["PrestaShop"],
    description: { es: "Consultoría e-commerce.", en: "E-commerce consulting." },
    link: "https://github.com/JAAG2021/optica-lumina-ecommerce"
  };
  const es = consultingCardHTML(item, "es");
  assert.match(es, /href="https:\/\/github\.com\/JAAG2021\/optica-lumina-ecommerce"/);
  assert.match(es, /Ver proyecto/);
  assert.doesNotMatch(es, /case-tag/);
  assert.match(consultingCardHTML(item, "en"), /View project/);
});

test("consultingSectionHTML renders one card per item", () => {
  const items = [
    { name: "A", sector: { es: "s", en: "s" }, services: ["X"], description: { es: "a", en: "a" }, link: null },
    { name: "B", sector: { es: "s", en: "s" }, services: ["Y"], description: { es: "b", en: "b" }, link: null }
  ];
  const html = consultingSectionHTML(items, "es");
  assert.equal((html.match(/<article class="consulting-card">/g) || []).length, 2);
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
