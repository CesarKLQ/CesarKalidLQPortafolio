import { apiGet } from "./api.js";
export async function getPlaylist() {
  try { return await apiGet("/playlist"); }
  catch {
    const response = await fetch(new URL("../data/playlist.json", import.meta.url), { cache: "no-store" });
    if (!response.ok) return [];
    return response.json();
  }
}
