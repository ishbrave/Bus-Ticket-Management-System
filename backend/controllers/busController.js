const Bus = require('../models/Bus');

const getBuses = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const total = await Bus.countDocuments();
    const buses = await Bus.find().sort({ createdAt: -1 }).skip(skip).limit(limit);

    res.json({
      success: true,
      data: buses,
      message: 'Buses fetched',
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
};

const getBus = async (req, res, next) => {
  try {
    const bus = await Bus.findById(req.params.id);
    if (!bus) return res.status(404).json({ success: false, data: null, message: 'Bus not found' });
    res.json({ success: true, data: bus, message: 'Bus fetched' });
  } catch (error) {
    next(error);
  }
};

const createBus = async (req, res, next) => {
  try {
    const bus = await Bus.create(req.body);
    res.status(201).json({ success: true, data: bus, message: 'Bus created' });
  } catch (error) {
    next(error);
  }
};

const updateBus = async (req, res, next) => {
  try {
    const bus = await Bus.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!bus) return res.status(404).json({ success: false, data: null, message: 'Bus not found' });
    res.json({ success: true, data: bus, message: 'Bus updated' });
  } catch (error) {
    next(error);
  }
};

const deleteBus = async (req, res, next) => {
  try {
    const bus = await Bus.findByIdAndDelete(req.params.id);
    if (!bus) return res.status(404).json({ success: false, data: null, message: 'Bus not found' });
    res.json({ success: true, data: null, message: 'Bus deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getBuses, getBus, createBus, updateBus, deleteBus };
