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

export function consultingCardHTML(item, lang) {
  const serviceBadges = item.services
    .map((service) => `<span class="badge">${service}</span>`)
    .join("");
  const footer = item.link
    ? `<a class="repo-link" href="${item.link}" target="_blank" rel="noopener noreferrer">${lang === "en" ? "View project" : "Ver proyecto"}</a>`
    : `<span class="case-tag">${lang === "en" ? "Case study" : "Caso de estudio"}</span>`;
  return `
    <article class="consulting-card">
      <h3>${item.name}</h3>
      <p class="sector">${item.sector[lang]}</p>
      <p>${item.description[lang]}</p>
      <div class="badges">${serviceBadges}</div>
      ${footer}
    </article>
  `.trim();
}

export function consultingSectionHTML(items, lang) {
  return items.map((item) => consultingCardHTML(item, lang)).join("\n");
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
