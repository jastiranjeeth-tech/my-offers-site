const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'offers.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS offers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    url TEXT,
    source TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    clicks INTEGER DEFAULT 0
  )`);
});

function addOffer(offer, cb) {
  const stmt = db.prepare('INSERT INTO offers (title, url, source) VALUES (?, ?, ?)');
  stmt.run(offer.title, offer.url, offer.source || null, function (err) {
    cb(err, this && this.lastID);
  });
  stmt.finalize();
}

function listOffers(cb) {
  db.all('SELECT id, title, url, source, created_at, clicks FROM offers ORDER BY created_at DESC', cb);
}

function incrementClicks(id, cb) {
  db.run('UPDATE offers SET clicks = clicks + 1 WHERE id = ?', id, function (err) {
    cb(err, this && this.changes);
  });
}

module.exports = { db, addOffer, listOffers, incrementClicks };
