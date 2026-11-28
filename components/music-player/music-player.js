export function initMusicPlayer(root, tracks) {
  const list = tracks || [];
  let current = 0;
  root.innerHTML = `<div class="track-meta"><div class="track-cover">♫</div><div><strong id="player-title">Bandcamp selection</strong><small id="player-artist">Selecciona una pista</small></div></div><div class="player-center" id="player-center"><div class="player-controls"><button data-prev aria-label="Anterior">|◀</button><button class="play-button" data-play aria-label="Abrir pista en Bandcamp">↗</button><button data-next aria-label="Siguiente">▶|</button></div><div class="progress-wrap"><span>Bandcamp</span><span>PLAYER</span></div></div><div class="player-extra"><a id="bandcamp-link" href="https://bandcamp.com" target="_blank" rel="noreferrer">OPEN BANDCAMP ↗</a></div>`;
  const title = root.querySelector("#player-title"), artist = root.querySelector("#player-artist"), link = root.querySelector("#bandcamp-link"), play = root.querySelector("[data-play]");
  function selectTrack(index) {
    if (!list.length) return;
    current = (index + list.length) % list.length;
    const track = list[current];
    title.textContent = track.title;
    artist.textContent = track.artist;
    link.href = track.bandcampUrl || "https://bandcamp.com";
    const center = root.querySelector("#player-center");
    if (track.embedUrl) {
      center.innerHTML = `<iframe title="Reproductor Bandcamp: ${String(track.title).replace(/"/g, "&quot;")}" src="${track.embedUrl}" style="width:100%;height:42px;border:0;background:transparent" loading="lazy" allow="autoplay"></iframe>`;
    } else {
      center.innerHTML = `<div class="player-controls"><button data-prev aria-label="Anterior">|◀</button><button class="play-button" data-play aria-label="Abrir pista en Bandcamp">↗</button><button data-next aria-label="Siguiente">▶|</button></div><div class="progress-wrap"><span>Bandcamp</span><span>PLAYER</span></div>`;
      center.querySelector("[data-prev]").addEventListener("click", () => selectTrack(current - 1));
      center.querySelector("[data-next]").addEventListener("click", () => selectTrack(current + 1));
      center.querySelector("[data-play]").addEventListener("click", () => window.open(track.bandcampUrl || "https://bandcamp.com", "_blank", "noopener"));
    }
    play.title = track.embedUrl ? "Reproductor oficial de Bandcamp" : "Abrir pista en Bandcamp";
  }
  root.querySelector("[data-prev]").addEventListener("click", () => selectTrack(current - 1));
  root.querySelector("[data-next]").addEventListener("click", () => selectTrack(current + 1));
  play.addEventListener("click", () => window.open(list[current]?.bandcampUrl || "https://bandcamp.com", "_blank", "noopener"));
  if (list.length) selectTrack(0);
  else { title.textContent = "Añade música en playlist.json"; artist.textContent = "Bandcamp · configuración pendiente"; }
}
