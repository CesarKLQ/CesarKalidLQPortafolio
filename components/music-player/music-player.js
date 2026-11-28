export function initMusicPlayer(root, tracks) {
  const list = Array.isArray(tracks) ? tracks : [];
  let current = 0;
  root.innerHTML = `<div class="track-meta"><div class="track-cover">♫</div><div class="track-text" aria-live="polite"><strong id="player-title"></strong><small id="player-artist"></small></div></div><div class="player-center"><button class="skip-track" data-prev aria-label="Canción anterior" title="Anterior">|◀</button><div class="bandcamp-slot"></div><button class="skip-track" data-next aria-label="Canción siguiente" title="Siguiente">▶|</button></div><div class="player-extra"><small class="track-count"></small><a id="bandcamp-link" target="_blank" rel="noopener noreferrer">OPEN BANDCAMP ↗</a></div>`;
  const q = s => root.querySelector(s);
  const slot = q('.bandcamp-slot');
  function selectTrack(index) {
    if (!list.length) return;
    current = (index + list.length) % list.length;
    const track = list[current];
    q('#player-title').textContent = track.title;
    q('#player-artist').textContent = track.artist;
    q('.track-count').textContent = `${current + 1} / ${list.length}`;
    q('#bandcamp-link').href = track.bandcampUrl || 'https://bandcamp.com';
    slot.replaceChildren();
    if (track.embedUrl) {
      const frame = document.createElement('iframe');
      frame.title = `Bandcamp: ${track.title}`;
      frame.src = track.embedUrl;
      frame.allow = 'autoplay';
      slot.append(frame);
    } else { slot.textContent = 'Escuchar en Bandcamp ↗'; }
  }
  q('[data-prev]').onclick = () => selectTrack(current - 1);
  q('[data-next]').onclick = () => selectTrack(current + 1);
  root.querySelectorAll('.skip-track').forEach(b => b.disabled = list.length < 2);
  if (list.length) selectTrack(0);
  else { q('#player-title').textContent = 'Sin canciones'; slot.textContent = 'Configura playlist.json'; q('#bandcamp-link').hidden = true; }
}

