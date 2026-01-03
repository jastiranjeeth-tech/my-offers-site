const express = require('express');
const path = require('path');
const cors = require('cors');
const { listOffers, incrementClicks } = require('./db');
const { scrapeAndStore } = require('./scrapers/sampleScraper');

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/offers', (req, res) => {
  listOffers((err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/scrape', async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'url required' });
  scrapeAndStore(url).then(() => res.json({ ok: true })).catch(err => res.status(500).json({ error: err.message }));
});

app.get('/r/:id', (req, res) => {
  const id = req.params.id;
  const db = require('./db').db;
  db.get('SELECT url FROM offers WHERE id = ?', id, (err, row) => {
    if (err || !row) return res.status(404).send('Not found');
    incrementClicks(id, () => {
      res.redirect(row.url);
    });
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
  // Optional: run a quick scrape on startup of the sample site if env var set
  if (process.env.START_SCRAPE_URL) {
    scrapeAndStore(process.env.START_SCRAPE_URL);
  }
});
