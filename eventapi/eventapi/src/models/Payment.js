const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  transactionId: {
    type: String,
    required: true,
    unique: true  // Ensures the transaction ID is unique across payments
  },
  phone: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Paid', 'Cancelled', 'Failed'],  // Adjusted enum values
    default: 'Pending'  // Default status when payment is initiated
  },
  transactionDate: {
    type: Date,
    default: Date.now  // Automatically sets the current date and time
  }
});

module.exports = mongoose.model('Payment', paymentSchema);
