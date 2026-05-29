const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  TripDate: {
    type: Date,
    required: [true, 'Trip date is required'],
  },
  DepartureTime: {
    type: String,
    required: [true, 'Departure time is required'],
  },
  AvailableSeats: {
    type: Number,
    default: 0,
  },
  bus: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bus',
    required: [true, 'Bus is required'],
  },
  route: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Route',
    required: [true, 'Route is required'],
  },
}, { timestamps: true });

tripSchema.pre('save', async function () {
  if (this.isNew && !this.AvailableSeats) {
    const Bus = mongoose.model('Bus');
    const bus = await Bus.findById(this.bus);
    this.AvailableSeats = bus ? bus.Capacity : 0;
  }
});

module.exports = mongoose.model('Trip', tripSchema);
