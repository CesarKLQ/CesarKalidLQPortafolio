import "../../config/settings.js";
import { mountSharedUI } from "../../components/shared.js";
import { getProjects, getBrands } from "../../services/projectService.js";
import { renderProjectCards, openProjectModal } from "../../components/project-card/project-card.js";
import { initAnimations } from "../../utils/animations.js";

await mountSharedUI();
const projects = await getProjects();
const featured = projects.find(p => p.featured) || projects[0];
if (featured) {
  document.querySelector("#featured-title").textContent = featured.title;
  document.querySelector("#featured-category").textContent = `${featured.category} · ${featured.year}`;
}
const grid = document.querySelector("#home-projects");
grid.innerHTML = renderProjectCards(projects.slice(0, 3));
grid.addEventListener("click", e => {
  const card = e.target.closest("[data-project-id]");
  if (card) openProjectModal(projects.find(p => String(p.id) === card.dataset.projectId));
});
document.querySelector("#brand-grid").innerHTML = (await getBrands()).map(b => `<a class="brand-item" href="${b.url || '#'}" target="_blank" rel="noreferrer">${b.name}</a>`).join("");
initAnimations();
