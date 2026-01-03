const fetch = require('node-fetch');
const cheerio = require('cheerio');
const { addOffer } = require('../db');

async function scrapeAndStore(url) {
  console.log('Scraping', url);
  try {
    const res = await fetch(url, { timeout: 15000 });
    const text = await res.text();
    const $ = cheerio.load(text);

    // Generic scraper: find promotional-looking links
    const anchors = $('a')
      .map((i, el) => {
        const href = $(el).attr('href');
        const text = $(el).text().trim();
        return { href, text };
      })
      .get()
      .filter(a => a.href && a.href.startsWith('http'))
      .slice(0, 50);

    for (const a of anchors) {
      const title = a.text || a.href;
      await new Promise((res) => addOffer({ title, url: a.href, source: url }, () => res()));
    }

    console.log('Stored', anchors.length, 'offers from', url);
  } catch (err) {
    console.error('Scrape failed', err && err.message);
  }
}

module.exports = { scrapeAndStore };
