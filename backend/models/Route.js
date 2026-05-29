const mongoose = require('mongoose');

const routeSchema = new mongoose.Schema({
  RouteCode: {
    type: String,
    required: [true, 'Route code is required'],
    unique: true,
    trim: true,
    uppercase: true,
  },
  Departure: {
    type: String,
    required: [true, 'Departure location is required'],
    trim: true,
  },
  Destination: {
    type: String,
    required: [true, 'Destination location is required'],
    trim: true,
  },
  Distance: {
    type: Number,
    required: [true, 'Distance is required'],
    min: [1, 'Distance must be positive'],
  },
  TicketPrice: {
    type: Number,
    required: [true, 'Ticket price is required'],
    min: [0, 'Ticket price cannot be negative'],
  },
}, { timestamps: true });

module.exports = mongoose.model('Route', routeSchema);
