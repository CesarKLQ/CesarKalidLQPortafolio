import { getPlaylist } from "../services/musicService.js";
import { initMusicPlayer } from "./music-player/music-player.js";

export async function mountSharedUI() {
  const header = document.querySelector("#site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `<div class="header-main"><a class="brand-lockup" href="/index.html"><span class="brand-symbol">✳</span> ARTIST_FILE</a><span class="header-status">INDEPENDENT CREATIVE PORTFOLIO</span></div><nav class="nav-tabs" aria-label="Navegación principal"><a href="/index.html#presentacion">Presentación</a><a href="/index.html#trabajo">Trabajo</a><a href="/index.html#colaboraciones">Trabajado en</a><a href="/pages/projects/projects.html">Nuevos proyectos</a><a href="/pages/artists/artists.html">Playlist / músicos</a><a href="/index.html#site-footer">Redes</a></nav>`;
    const path = location.pathname;
    header.querySelectorAll(".nav-tabs a").forEach(a => {
      if (a.getAttribute("href") === path) a.classList.add("active");
    });
  }
  const footer = document.querySelector("#site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `<div class="footer-about"><p class="eyebrow">END OF TRANSMISSION</p><div class="footer-title">Gracias por llegar<br>hasta aquí<span class="accent-text">.</span></div><p class="footer-copy">Este portafolio es un archivo en constante construcción. Para colaboraciones, proyectos o simplemente conversar, puedes encontrarme en estas plataformas.</p><small class="footer-copy">© 2026 · ARTIST_FILE · PORTAFOLIO DEMO</small></div><div><div class="footer-label">EXPLORE</div><div class="footer-links"><a href="/index.html#presentacion">Presentación</a><a href="/pages/projects/projects.html">Proyectos</a><a href="/pages/artists/artists.html">Músicos / playlist</a><a href="#" data-contact-open>Contacto</a></div></div><div><div class="footer-label">FIND ME ELSEWHERE</div><div class="social-links"><a class="social-icon" href="#" aria-label="Instagram">IG</a><a class="social-icon" href="#" aria-label="Behance">Be</a><a class="social-icon" href="#" aria-label="Newgrounds">NG</a><a class="social-icon" href="#" aria-label="Bandcamp">BC</a></div></div>`;
  }
  const player = document.querySelector("#music-player");
  if (player) {
    player.className = "music-player";
    initMusicPlayer(player, await getPlaylist());
    dockPlayerAtFooter(player, footer);
  }
  mountContactModal();
}
export function dockPlayerAtFooter(player, footer) {
  if (!footer) return;
  const update = () => {
    const rect = footer.getBoundingClientRect();
    const playerHeight = player.offsetHeight || 70;
    const docked = rect.top < window.innerHeight - playerHeight;
    player.classList.toggle("footer-docked", docked);
    if (docked) {
      player.style.top = `${window.scrollY + rect.top}px`;
    } else {
      player.style.top = "";
    }
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  new ResizeObserver(update).observe(document.body);
  window.addEventListener("portfolio:navigate", update);
  update();
}
function mountContactModal() {
  const root = document.querySelector("#contact-modal-root");
  if (!root) return;
  document.addEventListener("click", e => {
    if (e.target.closest("[data-contact-open]")) {
      e.preventDefault();
      root.innerHTML = `<div class="modal-backdrop" data-modal-backdrop><section class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="contact-title"><button class="modal-close" data-modal-close aria-label="Cerrar">×</button><p class="eyebrow">LET'S TALK / CONTACT</p><h2 id="contact-title">Iniciemos algo.</h2><p>Este formulario es una interfaz de demostración. Para recibir mensajes, conecta un servicio de formularios o un endpoint propio.</p><form id="contact-form"><div class="form-field"><label for="contact-name">NOMBRE</label><input id="contact-name" required autocomplete="name"></div><div class="form-field"><label for="contact-email">CORREO</label><input id="contact-email" type="email" required autocomplete="email"></div><div class="form-field"><label for="contact-subject">ASUNTO</label><input id="contact-subject" required></div><div class="form-field"><label for="contact-message">MENSAJE</label><textarea id="contact-message" required></textarea></div><p class="form-message" id="contact-status"></p><button class="button button-primary" type="submit">Preparar mensaje ↗</button></form></section></div>`;
      root.querySelector("[data-modal-close]").focus();
    }
  });
  root.addEventListener("click", e => {
    if (e.target.matches("[data-modal-close]") || e.target.matches("[data-modal-backdrop]")) root.innerHTML = "";
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") root.innerHTML = ""; });
  root.addEventListener("submit", e => {
    if (e.target.id !== "contact-form") return;
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.target).entries());
    const name = root.querySelector("#contact-name").value.trim();
    const email = root.querySelector("#contact-email").value.trim();
    const subject = root.querySelector("#contact-subject").value.trim();
    const message = root.querySelector("#contact-message").value.trim();
    if (!name || !email || !subject || !message) return;
    const mailto = `mailto:contact@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\nDe: ${name} (${email})`)}`;
    root.querySelector("#contact-status").textContent = "Se abrirá tu aplicación de correo. Sustituye contact@example.com por tu dirección real en shared.js.";
    window.location.href = mailto;
  });
}
