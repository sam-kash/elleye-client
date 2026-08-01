import fetch from "node-fetch";

const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
const FALLBACK_POSTER =
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80";

export async function getHighResPoster(title, fallbackScrapedPoster = null) {
  // Read process.env dynamically inside the function
  const TMDB_API_KEY = process.env.TMDB_API_KEY;

  if (!TMDB_API_KEY) {
    console.log(`[PosterResolver] TMDB_API_KEY missing in process.env at runtime!`);
    return fallbackScrapedPoster || FALLBACK_POSTER;
  }

  try {
    // Clean title: split by colon or dash to maximize hit rate
    const simplifiedTitle = title.split(":")[0].split("-")[0].trim();
    const query = encodeURIComponent(simplifiedTitle);

    const res = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${query}`
    );
    const data = await res.json();

    if (data.results && data.results.length > 0) {
      const match = data.results.find((m) => m.poster_path);
      if (match) {
        console.log(`[PosterResolver] TMDB match found for "${title}" -> "${match.title}"`);
        return `${TMDB_IMAGE_BASE}${match.poster_path}`;
      }
    }

    console.log(`[PosterResolver] No TMDB results found for query: "${simplifiedTitle}"`);
  } catch (err) {
    console.error(`[PosterResolver] TMDB fetch error for "${title}":`, err.message);
  }

  // Fallback to scraped poster if valid, otherwise Unsplash
  if (
    fallbackScrapedPoster &&
    fallbackScrapedPoster.startsWith("http") &&
    !fallbackScrapedPoster.includes("bmscdn.com")
  ) {
    return fallbackScrapedPoster;
  }

  return FALLBACK_POSTER;
}