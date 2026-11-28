import "../../config/settings.js";

import { getArtists } from "../../services/projectService.js";
export async function initArtists(root = document) {
    const artists = await getArtists();
    root.querySelector("#artist-grid").innerHTML = artists.map(a => `<article class="artist-card"><div class="artist-art">${a.symbol || "♫"}</div><h2>${a.name}</h2><p>${a.description}</p><a href="${a.bandcampUrl}" target="_blank" rel="noreferrer">VISIT BANDCAMP ↗</a></article>`).join("");

}
