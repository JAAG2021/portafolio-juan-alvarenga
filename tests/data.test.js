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

test("ui has bilingual labels for the fixed section headings", () => {
  for (const key of ["projects", "skills", "contact"]) {
    assert.ok(PORTFOLIO_DATA.ui[key].es);
    assert.ok(PORTFOLIO_DATA.ui[key].en);
  }
});
