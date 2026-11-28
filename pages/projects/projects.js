import "../../config/settings.js";

import { getProjects } from "../../services/projectService.js";
import { renderProjectCards, openProjectModal, hydrateProjectCards, mountProjectMedia } from "../../components/project-card/project-card.js";
export async function initProjects(root = document) {
    const projects = await getProjects();
    const filters = ["all", ...new Set(projects.map(p => p.category))];
    const filterRoot = root.querySelector("#project-filters");
    filterRoot.innerHTML = filters.map((f, i) => `<button class="filter ${i === 0 ? "active" : ""}" data-filter="${f}">${i === 0 ? "Todo" : f}</button>`).join("");
    const grid = root.querySelector("#all-projects");
    function render(filter = "all") { const shown = filter === "all" ? projects : projects.filter(p => p.category === filter); grid.innerHTML = renderProjectCards(shown); hydrateProjectCards(grid, shown); }
    render();
    filterRoot.addEventListener("click", e => { const btn = e.target.closest("[data-filter]"); if (!btn) return; filterRoot.querySelectorAll("button").forEach(b => b.classList.toggle("active", b === btn)); render(btn.dataset.filter); });
    grid.addEventListener("click", e => { const card = e.target.closest("[data-project-id]"); if (card) openProjectModal(projects.find(p => String(p.id) === card.dataset.projectId)); });

}
