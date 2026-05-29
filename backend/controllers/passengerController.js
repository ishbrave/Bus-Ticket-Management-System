const Passenger = require('../models/Passenger');

const getPassengers = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const total = await Passenger.countDocuments();
    const passengers = await Passenger.find().sort({ createdAt: -1 }).skip(skip).limit(limit);

    res.json({
      success: true,
      data: passengers,
      message: 'Passengers fetched',
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
};

const getPassenger = async (req, res, next) => {
  try {
    const passenger = await Passenger.findById(req.params.id);
    if (!passenger) return res.status(404).json({ success: false, data: null, message: 'Passenger not found' });
    res.json({ success: true, data: passenger, message: 'Passenger fetched' });
  } catch (error) {
    next(error);
  }
};

const createPassenger = async (req, res, next) => {
  try {
    const passenger = await Passenger.create(req.body);
    res.status(201).json({ success: true, data: passenger, message: 'Passenger created' });
  } catch (error) {
    next(error);
  }
};

const updatePassenger = async (req, res, next) => {
  try {
    const passenger = await Passenger.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!passenger) return res.status(404).json({ success: false, data: null, message: 'Passenger not found' });
    res.json({ success: true, data: passenger, message: 'Passenger updated' });
  } catch (error) {
    next(error);
  }
};

const deletePassenger = async (req, res, next) => {
  try {
    const passenger = await Passenger.findByIdAndDelete(req.params.id);
    if (!passenger) return res.status(404).json({ success: false, data: null, message: 'Passenger not found' });
    res.json({ success: true, data: null, message: 'Passenger deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getPassengers, getPassenger, createPassenger, updatePassenger, deletePassenger };
