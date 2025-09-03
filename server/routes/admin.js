const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Plywood = require('../models/Plywood');
const HeroBanner = require('../models/HeroBanner');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// Admin authentication middleware
const adminAuth = (req, res, next) => {
  const token = req.headers.authorization;
  if (token === process.env.ADMIN_TOKEN) {
    next();
  } else {
    res.status(401).json({ message: 'Unauthorized' });
  }
};

// Create new plywood
router.post('/plywood', adminAuth, upload.array('images', 10), async (req, res) => {
  try {
    const plywoodData = {
      ...req.body,
      thickness: JSON.parse(req.body.thickness),
      features: JSON.parse(req.body.features),
      specifications: JSON.parse(req.body.specifications),
      images: req.files.map(file => ({
        url: `/uploads/${file.filename}`,
        alt: req.body.name
      }))
    };

    if (req.files[0]) {
      plywoodData.heroImage = {
        url: `/uploads/${req.files[0].filename}`,
        alt: req.body.name
      };
    }

    const plywood = new Plywood(plywoodData);
    await plywood.save();
    res.json(plywood);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update plywood
router.put('/plywood/:id', adminAuth, upload.array('images', 10), async (req, res) => {
  try {
    const updateData = { ...req.body };
    
    if (req.body.thickness) updateData.thickness = JSON.parse(req.body.thickness);
    if (req.body.features) updateData.features = JSON.parse(req.body.features);
    if (req.body.specifications) updateData.specifications = JSON.parse(req.body.specifications);
    
    if (req.files.length > 0) {
      updateData.images = req.files.map(file => ({
        url: `/uploads/${file.filename}`,
        alt: req.body.name
      }));
      updateData.heroImage = {
        url: `/uploads/${req.files[0].filename}`,
        alt: req.body.name
      };
    }

    const plywood = await Plywood.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(plywood);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete plywood
router.delete('/plywood/:id', adminAuth, async (req, res) => {
  try {
    await Plywood.findByIdAndDelete(req.params.id);
    res.json({ message: 'Plywood deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Upload hero banner
router.post('/hero-banner', adminAuth, upload.single('image'), async (req, res) => {
  try {
    const banner = new HeroBanner({
      ...req.body,
      image: {
        url: `/uploads/${req.file.filename}`,
        alt: req.body.title
      }
    });
    await banner.save();
    res.json(banner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all hero banners
router.get('/hero-banners', async (req, res) => {
  try {
    const banners = await HeroBanner.find({ isActive: true }).sort({ order: 1 });
    res.json(banners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;