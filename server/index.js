import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { initCronJobs, runScraperPipeline } from './cron.js';

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, 'data', 'movies.json');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Route: Get movies from cached JSON store
app.get('/api/movies', async (req, res) => {
  try {
    const fileExists = await fs.stat(DATA_FILE).then(() => true).catch(() => false);

    if (!fileExists) {
      return res.status(200).json({ status: 'pending', data: [] });
    }

    const rawData = await fs.readFile(DATA_FILE, 'utf-8');
    const movies = JSON.parse(rawData);

    res.status(200).json({ status: 'success', data: movies });
  } catch (error) {
    console.error('Error serving /api/movies:', error);
    res.status(500).json({ status: 'error', message: 'Failed to fetch movies' });
  }
});

// API Route: Manual trigger for instant re-scraping
app.post('/api/movies/sync', async (req, res) => {
  runScraperPipeline(); // Run asynchronously in background
  res.status(200).json({ status: 'initiated', message: 'Scraper sync process triggered' });
});

app.listen(PORT, () => {
  console.log(`[Server] Eleye backend running on http://localhost:${PORT}`);
  console.log(`[Server] TMDB API Key loaded: ${process.env.TMDB_API_KEY ? 'Yes' : 'No'}`);
  
  // Start background cron jobs
  initCronJobs();
});