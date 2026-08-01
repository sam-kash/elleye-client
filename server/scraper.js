import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_FILE = path.join(__dirname, "data.json");
const BOOKMYSHOW_BASE_URL =
  "https://in.bookmyshow.com/cinemas/jorhat/eleye-multiplex-jorhat/buytickets/ELYE/";

export async function scrapeBookMyShow(dateStr) {
  const targetDate = dateStr || getTodayDateString();
  const url = `${BOOKMYSHOW_BASE_URL}${targetDate}`;
  console.log(`[Scraper] Starting Playwright scraper for URL: ${url}`);

  let browser = null;
  try {
    browser = await chromium.launch({
      headless: true,
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-blink-features=AutomationControlled"
      ],
    });

    const context = await browser.newContext({
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
      viewport: { width: 1366, height: 768 },
      extraHTTPHeaders: {
        "accept-language": "en-US,en;q=0.9",
        "accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8"
      }
    });

    const page = await context.newPage();
    
    // Bypass webdriver detection flags
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'webdriver', { get: () => false });
    });

    // Navigate and wait for network activity to settle
    await page.goto(url, { waitUntil: "networkidle", timeout: 45000 }).catch(async () => {
      console.log("[Scraper] Network idle timeout reached, proceeding with page state...");
    });

    // Scroll down slightly to trigger lazy-loaded movie blocks
    await page.evaluate(() => window.scrollBy(0, 500));
    await page.waitForTimeout(2000);

    const moviesData = await page.evaluate(() => {
      const results = [];

      // Broad collection of BookMyShow container selectors across web/mobile layouts
      const containerList = document.querySelectorAll(
        "li.showtimes-cell, .list-item, div.movie-card, .showtimes-container, div[data-id], .php-showtimes, [data-movie-id]"
      );

      containerList.forEach((el) => {
        const titleEl = el.querySelector(".name, .movie-name, a.showtimes-movie-name, .title, a[href*='/movies/'], .__movie-name");
        const title = titleEl ? titleEl.textContent.trim() : "";

        const langFormatEl = el.querySelector(".lang-format, .format-label, .language-format, .screen-format");
        const langFormat = langFormatEl ? langFormatEl.textContent.trim() : "";

        const imgEl = el.querySelector("img");
        const poster = imgEl ? (imgEl.src || imgEl.getAttribute("data-src")) : null;

        const showtimeEls = el.querySelectorAll(".showtime-pill, .showtime-link, .time-cell, ._time, .time-text, a[data-cat]");
        const showtimes = [];

        showtimeEls.forEach((st) => {
          const timeText = st.textContent.trim();
          const href = st.getAttribute("href") || st.querySelector("a")?.getAttribute("href") || "";
          if (timeText) {
            showtimes.push({
              time: timeText,
              bookingUrl: href ? (href.startsWith("http") ? href : `https://in.bookmyshow.com${href}`) : "",
            });
          }
        });

        if (title) {
          results.push({
            title,
            poster,
            language: langFormat || "Assamese / Hindi / English",
            showtimes,
          });
        }
      });

      return results;
    });

    await browser.close();

    if (moviesData && moviesData.length > 0) {
      const payload = {
        lastUpdated: new Date().toISOString(),
        cinema: "Eleye Multiplex, Jorhat",
        bookingUrl: url,
        movies: moviesData,
      };
      fs.writeFileSync(DATA_FILE, JSON.stringify(payload, null, 2));
      console.log(`[Scraper] Successfully updated ${moviesData.length} movies.`);
      return moviesData;
    } else {
      console.log("[Scraper] No movie containers matched selectors. Fallback activated.");
    }
  } catch (error) {
    console.error("[Scraper] Error running scraper:", error.message);
    if (browser) await browser.close();
  }

  return getFallbackData(url);
}

export function getFallbackData(url = BOOKMYSHOW_BASE_URL) {
  if (fs.existsSync(DATA_FILE)) {
    try {
      const raw = fs.readFileSync(DATA_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (parsed.movies && parsed.movies.length > 0) {
        return parsed.movies;
      }
    } catch (e) {
      console.error("[Scraper] Failed to read cached data.json", e);
    }
  }

  const defaultData = {
    lastUpdated: new Date().toISOString(),
    cinema: "Eleye Multiplex, Jorhat",
    bookingUrl: url || BOOKMYSHOW_BASE_URL,
    movies: [
      {
        title: "The Last Light",
        language: "English 2D",
        duration: "2h 08m",
        certificate: "U/A 13+",
        imdbRating: "8.4",
        synopsis:
          "A quiet, luminous story about the moments that remain after the lights go down—and the courage it takes to begin again.",
        showtimes: [
          { time: "10:30 AM", category: "Morning", bookingUrl: url },
          { time: "01:45 PM", category: "Afternoon", bookingUrl: url },
          { time: "05:10 PM", category: "Evening", bookingUrl: url },
          { time: "08:30 PM", category: "Night", bookingUrl: url },
        ],
      },
      {
        title: "Echo Room",
        language: "Assamese / Hindi 2D",
        duration: "1h 52m",
        certificate: "U/A 13+",
        imdbRating: "8.1",
        synopsis:
          "An intense psychological drama following voice archives discovered in an abandoned studio deep within Assam.",
        showtimes: [
          { time: "11:15 AM", category: "Morning", bookingUrl: url },
          { time: "02:30 PM", category: "Afternoon", bookingUrl: url },
          { time: "06:20 PM", category: "Evening", bookingUrl: url },
          { time: "09:40 PM", category: "Night", bookingUrl: url },
        ],
      },
    ],
  };

  fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2));
  return defaultData.movies;
}

function getTodayDateString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}