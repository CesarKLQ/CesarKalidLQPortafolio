import "../../config/settings.js";
import { mountSharedUI } from "../../components/shared.js";
import { getArtists } from "../../services/projectService.js";
await mountSharedUI();
const artists = await getArtists();
document.querySelector("#artist-grid").innerHTML = artists.map(a => `<article class="artist-card"><div class="artist-art">${a.symbol || "♫"}</div><h2>${a.name}</h2><p>${a.description}</p><a href="${a.bandcampUrl}" target="_blank" rel="noreferrer">VISIT BANDCAMP ↗</a></article>`).join("");
