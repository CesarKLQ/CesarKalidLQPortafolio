export function renderProjectCards(projects) {
  return projects.map(p => `<article class="project-card" data-project-id="${p.id}" tabindex="0" role="button" aria-label="Ver ${p.title}"><div class="project-thumb" style="${p.color ? `background:${p.color}` : ""}"><span class="eyebrow">PROJECT / ${String(p.id).padStart(3, "0")}</span></div><div class="project-info"><div><strong>${escapeHTML(p.title)}</strong><small>${escapeHTML(p.category)} · ${p.year}</small></div><span class="project-arrow">↗</span></div></article>`).join("");
}
export function openProjectModal(project) {
  if (!project) return;
  const root = document.querySelector("#project-modal-root");
  root.innerHTML = `<div class="modal-backdrop" data-project-backdrop><section class="modal-panel" role="dialog" aria-modal="true"><button class="modal-close" data-project-close>×</button><p class="eyebrow">PROJECT / ${project.year}</p><h2>${escapeHTML(project.title)}</h2><div class="project-modal-art">✳</div><p>${escapeHTML(project.description)}</p><p class="eyebrow">${escapeHTML(project.category)}</p>${project.url && project.url !== "#" ? `<a class="button button-primary" href="${project.url}" target="_blank" rel="noreferrer">Abrir proyecto ↗</a>` : ""}</section></div>`;
  root.addEventListener("click", function handler(e) {
    if (e.target.matches("[data-project-close]") || e.target.matches("[data-project-backdrop]")) { root.innerHTML = ""; root.removeEventListener("click", handler); }
  });
}
function escapeHTML(value = "") { return String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
