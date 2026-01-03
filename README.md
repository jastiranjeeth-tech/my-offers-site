# Offers Aggregator — Minimal Demo

This is a small demo app that:
- Scrapes a public page for links and stores them as "offers"
- Serves a small API and a static frontend listing offers
- Redirects via `/r/:id` and tracks clicks

Quick start (macOS / Linux):

```bash
cd /Users/ranjeethjasti/Desktop/website-for-offers
npm install
npm start
# Open http://localhost:3000
```

To run a one-off scrape from the command line:

```bash
SCRAPE_URL="https://dealslookup.com/" npm run scrape
```

Notes:
- This is a minimal starter. For production use add rate-limiting, robust parsing per-site, error handling, and respect robots.txt / site terms.
