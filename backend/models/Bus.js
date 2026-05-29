const mongoose = require('mongoose');

const busSchema = new mongoose.Schema({
  PlateNumber: {
    type: String,
    required: [true, 'Plate number is required'],
    unique: true,
    trim: true,
    uppercase: true,
  },
  Model: {
    type: String,
    required: [true, 'Model is required'],
    trim: true,
  },
  Capacity: {
    type: Number,
    required: [true, 'Capacity is required'],
    min: [1, 'Capacity must be at least 1'],
  },
  DriverName: {
    type: String,
    required: [true, 'Driver name is required'],
    trim: true,
  },
  DriverPhone: {
    type: String,
    required: [true, 'Driver phone is required'],
    trim: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Bus', busSchema);
