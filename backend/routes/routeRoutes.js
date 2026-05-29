const express = require('express');
const router = express.Router();
const { getRoutes, getRoute, createRoute, updateRoute, deleteRoute } = require('../controllers/routeController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { routeValidationRules } = require('../validations/routeValidation');

router.route('/')
  .get(protect, getRoutes)
  .post(protect, routeValidationRules, validate, createRoute);

router.route('/:id')
  .get(protect, getRoute)
  .put(protect, routeValidationRules, validate, updateRoute)
  .delete(protect, deleteRoute);

module.exports = router;
