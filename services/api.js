const API_BASE_URL = window.PORTFOLIO_CONFIG?.apiBaseUrl || "";
export async function apiGet(path) {
  if (!API_BASE_URL) throw new Error("API_BASE_URL no está configurada");
  const response = await fetch(`${API_BASE_URL}${path}`);
  if (!response.ok) throw new Error(`API error ${response.status}`);
  return response.json();
}
