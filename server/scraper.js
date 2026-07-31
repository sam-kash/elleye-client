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
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const context = await browser.newContext({
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      viewport: { width: 1280, height: 800 },
    });

    const page = await context.newPage();
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(4000);

    const moviesData = await page.evaluate(() => {
      const movieElements = document.querySelectorAll(".showtimes-cell, .list-item, [data-[#showtimes]]");
      const results = [];

      // Try selecting standard BookMyShow elements
      const containerList = document.querySelectorAll("li.showtimes-cell, div.movie-card, .showtimes-container");

      containerList.forEach((el) => {
        const titleEl = el.querySelector(".name, .movie-name, a.showtimes-movie-name");
        const title = titleEl ? titleEl.textContent.trim() : "";

        const langFormatEl = el.querySelector(".lang-format, .format-label");
        const langFormat = langFormatEl ? langFormatEl.textContent.trim() : "";

        const showtimeEls = el.querySelectorAll(".showtime-pill, .showtime-link, .time-cell");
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
      return payload;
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
      return JSON.parse(raw);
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
  return defaultData;
}

function getTodayDateString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}
