import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', 'data');
const DATA_FILE = path.join(DATA_DIR, 'vibe-revenue.db');

let db;

function getDb() {
  if (!db) {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    db = new Database(DATA_FILE);
    db.exec(`
      CREATE TABLE IF NOT EXISTS revenue (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        amount REAL NOT NULL,
        source TEXT NOT NULL,
        note TEXT,
        date TEXT NOT NULL
      )
    `);
  }
  return db;
}

export function addRevenue({ amount, source, note }) {
  const database = getDb();
  const stmt = database.prepare(
    'INSERT INTO revenue (amount, source, note, date) VALUES (?, ?, ?, ?)'
  );
  stmt.run(amount, source, note || '', new Date().toISOString());
}

export function getRevenueEntries() {
  const database = getDb();
  return database.prepare('SELECT * FROM revenue ORDER BY date DESC').all();
}

export function getTotalRevenue() {
  const database = getDb();
  const result = database.prepare('SELECT COALESCE(SUM(amount), 0) as total FROM revenue').get();
  return result.total;
}

export function getRevenueBySource() {
  const database = getDb();
  const rows = database.prepare(
    'SELECT source, SUM(amount) as total FROM revenue GROUP BY source ORDER BY total DESC'
  ).all();
  const map = {};
  for (const row of rows) map[row.source] = row.total;
  return map;
}

export function getTrend() {
  const database = getDb();
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  return database.prepare(
    `SELECT DATE(date) as date, SUM(amount) as total
     FROM revenue
     WHERE DATE(date) >= ?
     GROUP BY DATE(date)
     ORDER BY date ASC`
  ).all(sevenDaysAgo);
}

export function listEntries({ source } = {}) {
  const database = getDb();
  if (source) {
    return database.prepare('SELECT * FROM revenue WHERE source = ? ORDER BY date DESC').all(source);
  }
  return getRevenueEntries();
}

export function closeDb() {
  if (db) { db.close(); db = null; }
}
