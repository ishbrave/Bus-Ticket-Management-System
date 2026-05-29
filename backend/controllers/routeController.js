const Route = require('../models/Route');

const getRoutes = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const total = await Route.countDocuments();
    const routes = await Route.find().sort({ createdAt: -1 }).skip(skip).limit(limit);

    res.json({
      success: true,
      data: routes,
      message: 'Routes fetched',
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
};

const getRoute = async (req, res, next) => {
  try {
    const route = await Route.findById(req.params.id);
    if (!route) return res.status(404).json({ success: false, data: null, message: 'Route not found' });
    res.json({ success: true, data: route, message: 'Route fetched' });
  } catch (error) {
    next(error);
  }
};

const createRoute = async (req, res, next) => {
  try {
    const route = await Route.create(req.body);
    res.status(201).json({ success: true, data: route, message: 'Route created' });
  } catch (error) {
    next(error);
  }
};

const updateRoute = async (req, res, next) => {
  try {
    const route = await Route.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!route) return res.status(404).json({ success: false, data: null, message: 'Route not found' });
    res.json({ success: true, data: route, message: 'Route updated' });
  } catch (error) {
    next(error);
  }
};

const deleteRoute = async (req, res, next) => {
  try {
    const route = await Route.findByIdAndDelete(req.params.id);
    if (!route) return res.status(404).json({ success: false, data: null, message: 'Route not found' });
    res.json({ success: true, data: null, message: 'Route deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getRoutes, getRoute, createRoute, updateRoute, deleteRoute };
