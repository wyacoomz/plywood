const mongoose = require('mongoose');

const plywoodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Commercial', 'Marine', 'BWP', 'BWR', 'Flexi', 'Fire Retardant']
  },
  thickness: [{
    type: Number,
    required: true
  }],
  price: {
    type: Number,
    required: true
  },
  features: [{
    type: String
  }],
  specifications: [{
    key: String,
    value: String
  }],
  images: [{
    url: String,
    alt: String
  }],
  heroImage: {
    url: String,
    alt: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Plywood', plywoodSchema);