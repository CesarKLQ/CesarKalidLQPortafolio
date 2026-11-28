import "../../config/settings.js";

import { getProjects, getBrands } from "../../services/projectService.js";
import { renderProjectCards, openProjectModal, hydrateProjectCards, mountProjectMedia } from "../../components/project-card/project-card.js";
import { initAnimations } from "../../utils/animations.js";

export async function initHome(root = document) {
  const projects = await getProjects();
  const featured = projects.find(p => p.featured) || projects[0];
  if (featured) {
    mountProjectMedia(root.querySelector("#featured-art"), featured);
    root.querySelector("#featured-title").textContent = featured.title;
    root.querySelector("#featured-category").textContent = `${featured.category} · ${featured.year}`;
  }
  const grid = root.querySelector("#home-projects");
  grid.innerHTML = renderProjectCards(projects.slice(0, 3));
  hydrateProjectCards(grid, projects);
  grid.addEventListener("click", e => {
    const card = e.target.closest("[data-project-id]");
    if (card) openProjectModal(projects.find(p => String(p.id) === card.dataset.projectId));
  });
  root.querySelector("#brand-grid").innerHTML = (await getBrands()).map(b => `<a class="brand-item" href="${b.url || '#'}" target="_blank" rel="noreferrer">${b.name}</a>`).join("");
  initAnimations(root);

}
