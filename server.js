const express = require('express');
const db = require('./db');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

// GET /api/transactions — return all transactions
app.get('/api/transactions', (req, res) => {
  const txns = db.getAll();
  res.json(txns);
});

// POST /api/transactions — add a transaction
app.post('/api/transactions', (req, res) => {
  const { id, type, amount, category, date, note } = req.body;

  if (!id || !type || !amount || !category || !date) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  if (!['income', 'expense'].includes(type)) {
    return res.status(400).json({ error: 'type must be income or expense' });
  }
  if (typeof amount !== 'number' || amount <= 0) {
    return res.status(400).json({ error: 'amount must be a positive number' });
  }

  db.insert({ id, type, amount, category, date, note: note || '' });
  res.status(201).json({ ok: true });
});

// DELETE /api/transactions/:id — delete a transaction
app.delete('/api/transactions/:id', (req, res) => {
  const deleted = db.remove(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Transaction not found' });
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Personal Finance running at http://localhost:${PORT}`);
});
