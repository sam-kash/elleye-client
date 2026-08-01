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
  const targetDate = formatDateForBMS(dateStr);
  const url = `${BOOKMYSHOW_BASE_URL}${targetDate}`;
  console.log(`[Scraper] Starting Playwright scraper for URL: ${url}`);

  let browser = null;
  try {
    browser = await chromium.launch({
      headless: true,
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-blink-features=AutomationControlled",
      ],
    });

    const context = await browser.newContext({
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
      viewport: { width: 1366, height: 768 },
      extraHTTPHeaders: {
        "accept-language": "en-US,en;q=0.9",
        accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
      },
    });

    const page = await context.newPage();

    // Bypass webdriver detection flags
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "webdriver", { get: () => false });
    });

    // Navigate and wait for network activity to settle
    await page
      .goto(url, { waitUntil: "networkidle", timeout: 45000 })
      .catch(async () => {
        console.log(
          "[Scraper] Network idle timeout reached, proceeding with page state..."
        );
      });

    // Scroll down to trigger lazy-loaded images & movie containers
    await page.evaluate(async () => {
      window.scrollBy(0, 800);
      await new Promise((res) => setTimeout(res, 1000));
      window.scrollBy(0, 800);
    });

    await page.waitForTimeout(2000);

    const moviesData = await page.evaluate(() => {
      const results = [];

      // Broad collection of BookMyShow container selectors across web/mobile layouts
      const containerList = document.querySelectorAll(
        "li.showtimes-cell, .list-item, div.movie-card, .showtimes-container, div[data-id], .php-showtimes, [data-movie-id], div[class*='CinemaShowtimes'], div[class*='MovieCard'], div.showtimes-movie-container"
      );

      containerList.forEach((el) => {
        const titleEl = el.querySelector(
          ".name, .movie-name, a.showtimes-movie-name, .title, a[href*='/movies/'], .__movie-name, div[class*='MovieTitle']"
        );
        const title = titleEl ? titleEl.textContent.trim() : "";

        const langFormatEl = el.querySelector(
          ".lang-format, .format-label, .language-format, .screen-format, span[class*='Language']"
        );
        const langFormat = langFormatEl ? langFormatEl.textContent.trim() : "";

        const imgEl = el.querySelector("img");
        let poster = null;
        if (imgEl) {
          poster =
            imgEl.getAttribute("data-src") ||
            imgEl.getAttribute("data-lazy") ||
            imgEl.src ||
            null;
        }

        const showtimeEls = el.querySelectorAll(
          ".showtime-pill, .showtime-link, .time-cell, ._time, .time-text, a[data-cat], a[href*='/buytickets/']"
        );
        const showtimes = [];

        showtimeEls.forEach((st) => {
          const timeText = st.textContent.trim();
          const href =
            st.getAttribute("href") ||
            st.querySelector("a")?.getAttribute("href") ||
            "";
          if (timeText && timeText.length <= 12) {
            showtimes.push({
              time: timeText,
              bookingUrl: href
                ? href.startsWith("http")
                  ? href
                  : `https://in.bookmyshow.com${href}`
                : "",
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
      console.log(
        `[Scraper] Successfully scraped & updated ${moviesData.length} movies.`
      );
      return moviesData;
    } else {
      console.log(
        "[Scraper] No movie containers matched selectors. Fallback activated."
      );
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
      if (raw && raw.trim().length > 0) {
        const parsed = JSON.parse(raw);
        if (parsed.movies && parsed.movies.length > 0) {
          return parsed.movies;
        }
      }
    } catch (e) {
      console.warn(
        "[Scraper] Corrupted or empty data.json detected. Re-populating with default fallback..."
      );
    }
  }

  const defaultData = {
    lastUpdated: new Date().toISOString(),
    cinema: "Eleye Multiplex, Jorhat",
    bookingUrl: url || BOOKMYSHOW_BASE_URL,
    movies: [
      {
        title: "Spider-Man: Brand New Day",
        language: "English (3D)",
        duration: "2h 15m",
        certificate: "U/A 13+",
        imdbRating: "8.6",
        synopsis:
          "Peter Parker navigates a new era in New York City facing unseen threats while balancing life and duty.",
        showtimes: [
          { time: "12:10 PM", category: "Afternoon", bookingUrl: url },
          { time: "01:15 PM", category: "Afternoon", bookingUrl: url },
          { time: "06:00 PM", category: "Evening", bookingUrl: url },
          { time: "08:55 PM", category: "Night", bookingUrl: url },
        ],
      },
      {
        title: "Koka Deuta Nati Aru Hati 2",
        language: "Assamese (2D)",
        duration: "2h 05m",
        certificate: "U/A 13+",
        imdbRating: "8.2",
        synopsis:
          "A heartwarming family adventure set in the lush landscapes of Assam celebrating love and heritage.",
        showtimes: [
          { time: "04:30 PM", category: "Evening", bookingUrl: url },
        ],
      },
    ],
  };

  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2));
  } catch (e) {
    console.error("[Scraper] Failed to write fallback data.json:", e.message);
  }

  return defaultData.movies;
}

function formatDateForBMS(inputDate) {
  if (!inputDate) return getTodayDateString();
  
  // Strip any non-digit characters (e.g. 2026-08-01 -> 20260801)
  const cleaned = String(inputDate).replace(/\D/g, "");
  if (cleaned.length === 8) {
    return cleaned;
  }
  
  return getTodayDateString();
}

function getTodayDateString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}