const Trip = require('../models/Trip');

const getTrips = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const total = await Trip.countDocuments();
    const trips = await Trip.find()
      .populate('bus route')
      .sort({ TripDate: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      data: trips,
      message: 'Trips fetched',
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
};

const getAllTrips = async (req, res, next) => {
  try {
    const trips = await Trip.find().populate('bus route').sort({ TripDate: -1 });
    res.json({ success: true, data: trips, message: 'All trips fetched' });
  } catch (error) {
    next(error);
  }
};

const getTrip = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id).populate('bus route');
    if (!trip) return res.status(404).json({ success: false, data: null, message: 'Trip not found' });
    res.json({ success: true, data: trip, message: 'Trip fetched' });
  } catch (error) {
    next(error);
  }
};

const createTrip = async (req, res, next) => {
  try {
    const trip = await Trip.create(req.body);
    const populated = await Trip.findById(trip._id).populate('bus route');
    res.status(201).json({ success: true, data: populated, message: 'Trip created' });
  } catch (error) {
    next(error);
  }
};

const updateTrip = async (req, res, next) => {
  try {
    const trip = await Trip.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate('bus route');
    if (!trip) return res.status(404).json({ success: false, data: null, message: 'Trip not found' });
    res.json({ success: true, data: trip, message: 'Trip updated' });
  } catch (error) {
    next(error);
  }
};

const deleteTrip = async (req, res, next) => {
  try {
    const trip = await Trip.findByIdAndDelete(req.params.id);
    if (!trip) return res.status(404).json({ success: false, data: null, message: 'Trip not found' });
    res.json({ success: true, data: null, message: 'Trip deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getTrips, getAllTrips, getTrip, createTrip, updateTrip, deleteTrip };
