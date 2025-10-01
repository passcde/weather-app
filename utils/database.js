// utils/database.js
const Database = require("better-sqlite3");

// Creates/opens database file
const db = new Database("data.db");

// Create table if it doesn’t exist
db.prepare(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT
  )
`).run();

module.exports = db;
