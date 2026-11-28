const projectBase = new URL("../../", import.meta.url);
function mediaURL(value) { return new URL(String(value).replace(/^\/?(?=assets\/)/, ""), projectBase).href; }
export function mountProjectMedia(root, project, detail = false) {
  if (!root || !project) return;
  if (project.color) root.style.background = project.color;
  const source = project.thumbnail ? mediaURL(project.thumbnail) : "";
  if (!source) return;
  const extension = new URL(source).pathname.split('.').pop().toLowerCase();
  const fallback = (message) => {
    const label = document.createElement('span'); label.className = 'eyebrow'; label.textContent = message;
    root.replaceChildren(label); root.classList.remove('has-media');
  };
  if (['mp4', 'avi', 'webm'].includes(extension)) {
    const video = document.createElement('video');
    video.className = 'project-media'; video.playsInline = true; video.preload = 'metadata';
    video.controls = detail; video.muted = !detail; video.loop = !detail;
    if (project.poster) video.poster = mediaURL(project.poster);
    const playable = extension === 'avi' && project.videoFallback ? mediaURL(project.videoFallback) : source;
    video.addEventListener('error', () => fallback('VIDEO / Abrir archivo original'), { once: true });
    root.replaceChildren(video); root.classList.add('has-media'); video.src = playable;
    return;
  }
  const isPDF = /\.pdf(?:[?#]|$)/i.test(source);
  if (isPDF) {
    const node = document.createElement(detail ? 'iframe' : 'span');
    if (detail) { node.src = source; node.title = project.title; }
    else { node.textContent = 'PDF / DOCUMENTO'; }
    node.className = 'project-media';
    root.replaceChildren(node); root.classList.add('has-media', 'pdf-media');
    return;
  }
  const img = document.createElement('img');
  img.alt = project.title || 'Proyecto'; img.className = 'project-media';
  root.replaceChildren(img); root.classList.add('has-media');
  img.addEventListener('error', () => {
    root.classList.remove('has-media');
    const fallback = document.createElement('span');
    fallback.className = 'eyebrow';
    fallback.textContent = 'Imagen no disponible';
    root.replaceChildren(fallback);
    console.warn('No se pudo cargar la miniatura:', source);
  }, { once: true });
  img.src = source;
}
export function hydrateProjectCards(root, projects) {
  root.querySelectorAll('[data-project-id]').forEach(card => mountProjectMedia(card.querySelector('.project-thumb'), projects.find(p => String(p.id) === card.dataset.projectId)));
}
export function renderProjectCards(projects) {
  return projects.map(p => `<article class="project-card" data-project-id="${p.id}" tabindex="0" role="button" aria-label="Ver ${p.title}"><div class="project-thumb" style="${p.color ? `background:${p.color}` : ""}"><span class="eyebrow">PROJECT / ${String(p.id).padStart(3, "0")}</span></div><div class="project-info"><div><strong>${escapeHTML(p.title)}</strong><small>${escapeHTML(p.category)} · ${p.year}</small></div><span class="project-arrow">↗</span></div></article>`).join("");
}
export function openProjectModal(project) {
  if (!project) return;
  const root = document.querySelector("#project-modal-root");
  root.innerHTML = `<div class="modal-backdrop" data-project-backdrop><section class="modal-panel" role="dialog" aria-modal="true"><button class="modal-close" data-project-close>×</button><p class="eyebrow">PROJECT / ${project.year}</p><h2>${escapeHTML(project.title)}</h2><div class="project-modal-art">✳</div><p>${escapeHTML(project.description)}</p><p class="eyebrow">${escapeHTML(project.category)}</p>${project.url && project.url !== "#" ? `<a class="button button-primary" href="${project.url}" target="_blank" rel="noreferrer">Abrir proyecto ↗</a>` : ""}</section></div>`;
  mountProjectMedia(root.querySelector(".project-modal-art"), project, true);
  if (/\.(pdf|avi|mp4|webm)(?:[?#]|$)/i.test(project.thumbnail || "")) { const a = document.createElement("a"); a.href = mediaURL(project.thumbnail); a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = "Abrir archivo original ↗"; root.querySelector(".modal-panel").append(a); }
  root.addEventListener("click", function handler(e) {
    if (e.target.matches("[data-project-close]") || e.target.matches("[data-project-backdrop]")) { root.innerHTML = ""; root.removeEventListener("click", handler); }
  });
}
function escapeHTML(value = "") { return String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
