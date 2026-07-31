import { SITE } from "../constants/site";

export async function fetchLiveMovies() {
  try {
    const res = await fetch(SITE.apiEndpoint, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error("API response not ok");
    const data = await res.json();
    if (data && data.movies && data.movies.length > 0) {
      return data;
    }
  } catch (error) {
    console.warn("[API Service] Backend API offline or unreachable, using fallback dataset:", error.message);
  }
  return null;
}
