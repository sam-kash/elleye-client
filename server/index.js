import express from "express";
import cors from "cors";
import { scrapeBookMyShow, getFallbackData } from "./scraper.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// API route to get current movie data
app.get("/api/movies", async (req, res) => {
  try {
    const data = getFallbackData();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch movie listings" });
  }
});

// Force refresh endpoint
app.post("/api/refresh", async (req, res) => {
  try {
    const { date } = req.body || {};
    const newData = await scrapeBookMyShow(date);
    res.json({ success: true, data: newData });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Periodic automated scraper trigger (every 20 minutes)
setInterval(() => {
  console.log("[Server] Triggering scheduled BookMyShow refresh...");
  scrapeBookMyShow().catch((err) =>
    console.error("[Server] Scheduled refresh error:", err.message)
  );
}, 20 * 60 * 1000);

app.listen(PORT, () => {
  console.log(`[Server] Eleye Multiplex Backend API running on port ${PORT}`);
  // Initial background scraper call
  getFallbackData();
});
