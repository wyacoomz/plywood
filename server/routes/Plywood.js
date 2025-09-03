const express = require('express');
const router = express.Router();
const Plywood = require('../models/Plywood');

// Get all active plywood
router.get('/', async (req, res) => {
  try {
    const plywood = await Plywood.find({ isActive: true });
    res.json(plywood);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single plywood by ID
router.get('/:id', async (req, res) => {
  try {
    const plywood = await Plywood.findById(req.params.id);
    if (!plywood) {
      return res.status(404).json({ message: 'Plywood not found' });
    }
    res.json(plywood);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Search plywood
router.get('/search/:query', async (req, res) => {
  try {
    const query = req.params.query;
    const plywood = await Plywood.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
        { category: { $regex: query, $options: 'i' } }
      ],
      isActive: true
    });
    res.json(plywood);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;