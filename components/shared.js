import { mountContactModal } from "./contact/contact.js";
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

