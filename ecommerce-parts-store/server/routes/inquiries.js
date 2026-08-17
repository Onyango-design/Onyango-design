const express = require('express');
const router = express.Router();

// POST create inquiry
router.post('/', (req, res) => {
  res.json({ message: 'Create inquiry', status: 'pending implementation' });
});

// GET all inquiries (admin)
router.get('/', (req, res) => {
  res.json({ message: 'Get all inquiries', status: 'pending implementation' });
});

// GET inquiry details
router.get('/:id', (req, res) => {
  res.json({ message: `Get inquiry ${req.params.id}`, status: 'pending implementation' });
});

// PUT reply to inquiry (admin)
router.put('/:id/reply', (req, res) => {
  res.json({ message: `Reply to inquiry ${req.params.id}`, status: 'pending implementation' });
});

module.exports = router;
