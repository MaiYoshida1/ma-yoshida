const baseUrl = import.meta.env.VITE_API_BASE ?? "http://127.0.0.1:8088/api";

async function getJson(path) {
  const res = await fetch(`${baseUrl}${path}`, {
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`api error: ${res.status} ${res.statusText} ${text}`);
  }
  return res.json();
}

export async function fetchMovies() {
  const json = await getJson("/movies");
  return json.data ?? [];
}

export async function fetchMovie(id) {
  const json = await getJson(`/movies/${id}`);
  return json.data ?? null;
}
