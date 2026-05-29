const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  BookingDate: {
    type: Date,
    default: Date.now,
  },
  SeatNumber: {
    type: Number,
    required: [true, 'Seat number is required'],
  },
  AmountPaid: {
    type: Number,
    required: [true, 'Amount paid is required'],
    min: [0, 'Amount cannot be negative'],
  },
  PaymentDate: {
    type: Date,
    default: Date.now,
  },
  PaymentStatus: {
    type: String,
    enum: ['Paid', 'Pending', 'Cancelled'],
    default: 'Pending',
  },
  trip: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Trip',
    required: [true, 'Trip is required'],
  },
  passenger: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Passenger',
    required: [true, 'Passenger is required'],
  },
}, { timestamps: true });

ticketSchema.index({ trip: 1, SeatNumber: 1 }, { unique: true });

module.exports = mongoose.model('Ticket', ticketSchema);
