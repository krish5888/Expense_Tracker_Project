import express from 'express';
import Expense from '../models/Expense.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try { res.json(await Expense.find().sort({ ExpDate: -1 })); }
  catch (e) { res.status(500).json({ message: e.message }); }
});

router.post('/', async (req, res) => {
  try { res.status(201).json(await Expense.create(req.body)); }
  catch (e) { res.status(400).json({ message: e.message }); }
});

router.get('/reports/summary', async (req, res) => {
  try {
    const rows = await Expense.find();
    const total = rows.reduce((sum, x) => sum + x.amount, 0);
    const category = {};
    rows.forEach(x => { category[x.category] = (category[x.category] || 0) + x.amount; });
    res.json({ total, count: rows.length, category });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const item = await Expense.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Expense not found' });
    res.json(item);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

router.put('/:id', async (req, res) => {
  try {
    const item = await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: 'Expense not found' });
    res.json(item);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    const item = await Expense.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Expense not found' });
    res.json({ message: 'Expense deleted' });
  } catch (e) { res.status(400).json({ message: e.message }); }
});

export default router;
