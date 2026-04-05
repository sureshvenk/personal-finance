const { DatabaseSync } = require('node:sqlite');
const path = require('path');

const db = new DatabaseSync(path.join(__dirname, 'finance.db'));

// Enable WAL mode for better performance
db.exec('PRAGMA journal_mode = WAL');

// Create table on startup
db.exec(`
  CREATE TABLE IF NOT EXISTS transactions (
    id       TEXT PRIMARY KEY,
    type     TEXT NOT NULL CHECK(type IN ('income', 'expense')),
    amount   REAL NOT NULL CHECK(amount > 0),
    category TEXT NOT NULL,
    date     TEXT NOT NULL,
    note     TEXT NOT NULL DEFAULT ''
  )
`);

module.exports = {
  getAll() {
    return db.prepare('SELECT * FROM transactions ORDER BY date DESC, rowid DESC').all();
  },

  insert(txn) {
    db.prepare(`
      INSERT INTO transactions (id, type, amount, category, date, note)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(txn.id, txn.type, txn.amount, txn.category, txn.date, txn.note);
  },

  remove(id) {
    const result = db.prepare('DELETE FROM transactions WHERE id = ?').run(id);
    return result.changes > 0;
  }
};
