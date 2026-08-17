const express = require('express');
const router = express.Router();

// POST create quotation request
router.post('/', (req, res) => {
  res.json({ message: 'Create quotation request', status: 'pending implementation' });
});

// GET quotation details
router.get('/:id', (req, res) => {
  res.json({ message: `Get quotation ${req.params.id}`, status: 'pending implementation' });
});

// GET all quotations (admin)
router.get('/', (req, res) => {
  res.json({ message: 'Get all quotations', status: 'pending implementation' });
});

// PUT send quotation (admin)
router.put('/:id/quote', (req, res) => {
  res.json({ message: `Send quotation for ${req.params.id}`, status: 'pending implementation' });
});

module.exports = router;
