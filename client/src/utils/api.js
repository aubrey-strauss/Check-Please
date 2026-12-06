// Referred to recipe-discovery useFetch: fetch, check response.ok, read json
// New: one helper adds the base URL and the Bearer token for every request
const API_URL = import.meta.env.VITE_API_URL; // how Vite reads your client .env

export async function apiFetch(path, { method = "GET", body, token } = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      // New: same header Postman sends from collection Authorization tab
      Authorization: token ? `Bearer ${token}` : "",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await response.json();
  if (!response.ok)
    throw new Error(json.message || `Request failed: ${response.status}`);
  return json;
}
