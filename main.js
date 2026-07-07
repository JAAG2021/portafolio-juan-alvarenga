import { PORTFOLIO_DATA } from "./data.js";
import { projectsSectionHTML, consultingSectionHTML, skillsSectionHTML } from "./render.js";
import { getStoredLang, setStoredLang, toggleLang } from "./i18n.js";

function render(lang) {
  document.documentElement.lang = lang;
  document.getElementById("tagline").textContent = PORTFOLIO_DATA.profile.tagline[lang];
  document.getElementById("projects-heading").textContent = PORTFOLIO_DATA.ui.projects[lang];
  document.getElementById("consulting-heading").textContent = PORTFOLIO_DATA.ui.consulting[lang];
  document.getElementById("skills-heading").textContent = PORTFOLIO_DATA.ui.skills[lang];
  document.getElementById("contact-heading").textContent = PORTFOLIO_DATA.ui.contact[lang];
  document.getElementById("projects-grid").innerHTML = projectsSectionHTML(PORTFOLIO_DATA.projects, lang);
  document.getElementById("consulting-grid").innerHTML = consultingSectionHTML(PORTFOLIO_DATA.consulting, lang);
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
