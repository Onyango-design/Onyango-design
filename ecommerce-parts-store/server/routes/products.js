const express = require('express');
const router = express.Router();

// GET all products
router.get('/', (req, res) => {
  res.json({ message: 'Get all products', status: 'pending implementation' });
});

// GET single product
router.get('/:id', (req, res) => {
  res.json({ message: `Get product ${req.params.id}`, status: 'pending implementation' });
});

// POST create product (admin only)
router.post('/', (req, res) => {
  res.json({ message: 'Create product', status: 'pending implementation' });
});

// PUT update product (admin only)
router.put('/:id', (req, res) => {
  res.json({ message: `Update product ${req.params.id}`, status: 'pending implementation' });
});

// DELETE product (admin only)
router.delete('/:id', (req, res) => {
  res.json({ message: `Delete product ${req.params.id}`, status: 'pending implementation' });
});

module.exports = router;
