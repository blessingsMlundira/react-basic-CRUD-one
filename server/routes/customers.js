const express = require('express');
const db = require('../db');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();
router.use(authMiddleware);

router.get('/', async (req, res) => {
  try {
    const rows = await db.all('SELECT * FROM customers ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const row = await db.get('SELECT * FROM customers WHERE id = ?', [req.params.id]);
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, email, phone, notes } = req.body;
    if (!name) return res.status(400).json({ error: 'Name required' });
    const info = await db.run('INSERT INTO customers (name, email, phone, notes) VALUES (?, ?, ?, ?)', [name, email || '', phone || '', notes || '']);
    const customer = await db.get('SELECT * FROM customers WHERE id = ?', [info.lastInsertRowid]);
    res.json(customer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { name, email, phone, notes } = req.body;
    const info = await db.run('UPDATE customers SET name = ?, email = ?, phone = ?, notes = ? WHERE id = ?', [name, email || '', phone || '', notes || '', req.params.id]);
    if (info.changes === 0) return res.status(404).json({ error: 'Not found' });
    const customer = await db.get('SELECT * FROM customers WHERE id = ?', [req.params.id]);
    res.json(customer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const info = await db.run('DELETE FROM customers WHERE id = ?', [req.params.id]);
    res.json({ deleted: info.changes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
