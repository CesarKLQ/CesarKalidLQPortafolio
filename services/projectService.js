import { apiGet } from "./api.js";
async function localJSON(file) {
  const response = await fetch(new URL(`../data/${file}`, import.meta.url), { cache: "no-store" });
  if (!response.ok) throw new Error(`No se pudo cargar ${file}`);
  return response.json();
}
export async function getProjects() {
  try { return await apiGet("/projects"); }
  catch { return localJSON("projects.json"); }
}
export async function getBrands() {
  try { return await apiGet("/brands"); }
  catch { return localJSON("brands.json"); }
}
export async function getArtists() {
  try { return await apiGet("/artists"); }
  catch { return localJSON("artists.json"); }
}
