import { SITE } from "../constants/site";

export async function fetchLiveMovies() {
  try {
    const res = await fetch(SITE.apiEndpoint, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error("API response not ok");
    const result = await res.json();
    const moviesList = Array.isArray(result)
      ? result
      : result?.data || result?.movies;

    if (Array.isArray(moviesList) && moviesList.length > 0) {
      return moviesList;
    }
  } catch (error) {
    console.warn(
      "[API Service] Backend API offline or unreachable, using fallback dataset:",
      error.message
    );
  }
  return null;
}

