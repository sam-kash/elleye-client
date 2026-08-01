import fetch from 'node-fetch';

/**
 * Resolves a high-resolution poster for a given movie title.
 * Priority:
 * 1. TMDB API (if TMDB_API_KEY is configured in env)
 * 2. OMDb API (if OMDB_API_KEY is configured in env)
 * 3. Fallback to existing scraped poster URL
 */
export async function getHighResPoster(title, fallbackUrl = '') {
  const tmdbKey = process.env.TMDB_API_KEY;
  const omdbKey = process.env.OMDB_API_KEY;

  // Strategy 1: TMDB Lookup
  if (tmdbKey) {
    try {
      const searchUrl = `https://api.themoviedb.org/3/search/movie?api_key=${tmdbKey}&query=${encodeURIComponent(title)}`;
      const res = await fetch(searchUrl);
      const data = await res.json();

      if (data.results && data.results.length > 0 && data.results[0].poster_path) {
        return `https://image.tmdb.org/t/p/w1280${data.results[0].poster_path}`;
      }
    } catch (error) {
      console.warn(`[PosterResolver] TMDB lookup failed for "${title}":`, error.message);
    }
  }

  // Strategy 2: OMDb Lookup
  if (omdbKey) {
    try {
      const omdbUrl = `http://www.omdbapi.com/?apikey=${omdbKey}&t=${encodeURIComponent(title)}`;
      const res = await fetch(omdbUrl);
      const data = await res.json();

      if (data.Response === 'True' && data.Poster && data.Poster !== 'N/A') {
        return data.Poster;
      }
    } catch (error) {
      console.warn(`[PosterResolver] OMDb lookup failed for "${title}":`, error.message);
    }
  }

  // Strategy 3: Return original scraped poster or a dark cinematic placeholder
  return fallbackUrl || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1000&auto=format&fit=crop';
}