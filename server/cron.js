import cron from 'node-cron';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { scrapeBookMyShow } from './scraper.js';
import { getHighResPoster } from './posterResolver.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, 'data', 'movies.json');

/**
 * Runs the scraper pipeline, enriches movie artwork, and persists the data.
 */
export async function runScraperPipeline() {
  console.log(`[Cron] [${new Date().toISOString()}] Starting BookMyShow sync pipeline...`);

  try {
    // 1. Run Playwright scraper to get raw movie data
    const rawMovies = await scrapeBookMyShow();

    // Safety guard: ensure rawMovies is an array and not empty
    if (!Array.isArray(rawMovies) || rawMovies.length === 0) {
      console.warn('[Cron] Scraper returned no valid movies. Keeping existing cache.');
      return;
    }

    // 2. Enrich posters concurrently
    console.log(`[Cron] Enriching posters for ${rawMovies.length} movies...`);
    const enrichedMovies = await Promise.all(
      rawMovies.map(async (movie) => {
        const highResPoster = await getHighResPoster(movie.title, movie.poster);
        return {
          ...movie,
          poster: highResPoster,
          updatedAt: new Date().toISOString()
        };
      })
    );

    // 3. Save enriched output to movies.json cache
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(enrichedMovies, null, 2), 'utf-8');

    console.log(`[Cron] Successfully updated ${enrichedMovies.length} movies in movies.json cache.`);
  } catch (error) {
    console.error('[Cron] Pipeline execution error:', error);
  }
}

/**
 * Initializes cron schedule.
 */
export function initCronJobs() {
  // Trigger once immediately on server launch
  runScraperPipeline();

  // Schedule to run every 6 hours
  cron.schedule('0 */6 * * *', () => {
    runScraperPipeline();
  });

  console.log('[Cron] Automated BookMyShow scraper cron job initialized (runs every 6 hours).');
}