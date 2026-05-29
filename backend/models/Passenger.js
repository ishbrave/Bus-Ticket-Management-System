const mongoose = require('mongoose');

const passengerSchema = new mongoose.Schema({
  FullName: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true,
  },
  PhoneNumber: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Passenger', passengerSchema);
