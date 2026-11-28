import "../../config/settings.js";
import { mountSharedUI } from "../../components/shared.js";
import { getProjects } from "../../services/projectService.js";
import { renderProjectCards, openProjectModal } from "../../components/project-card/project-card.js";
await mountSharedUI();
const projects = await getProjects();
const filters = ["all", ...new Set(projects.map(p => p.category))];
const filterRoot = document.querySelector("#project-filters");
filterRoot.innerHTML = filters.map((f, i) => `<button class="filter ${i === 0 ? "active" : ""}" data-filter="${f}">${i === 0 ? "Todo" : f}</button>`).join("");
const grid = document.querySelector("#all-projects");
function render(filter = "all") { const shown = filter === "all" ? projects : projects.filter(p => p.category === filter); grid.innerHTML = renderProjectCards(shown); }
render();
filterRoot.addEventListener("click", e => { const btn = e.target.closest("[data-filter]"); if (!btn) return; filterRoot.querySelectorAll("button").forEach(b => b.classList.toggle("active", b === btn)); render(btn.dataset.filter); });
grid.addEventListener("click", e => { const card = e.target.closest("[data-project-id]"); if (card) openProjectModal(projects.find(p => String(p.id) === card.dataset.projectId)); });
