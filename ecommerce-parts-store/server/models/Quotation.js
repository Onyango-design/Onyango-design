const mongoose = require('mongoose');

const quotationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: String,
  budget: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  description: String,
  quantity: {
    type: Number,
    default: 1
  },
  suggestedProducts: [{
    productId: mongoose.Schema.Types.ObjectId,
    productName: String,
    price: Number
  }],
  quotationAmount: Number,
  status: {
    type: String,
    enum: ['pending', 'quoted', 'accepted', 'rejected'],
    default: 'pending'
  },
  notes: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  quotedAt: Date
});

module.exports = mongoose.model('Quotation', quotationSchema);
