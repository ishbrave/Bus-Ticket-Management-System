const express = require('express');
const router = express.Router();
const { getTrips, getAllTrips, getTrip, createTrip, updateTrip, deleteTrip } = require('../controllers/tripController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { tripValidationRules, tripUpdateValidationRules } = require('../validations/tripValidation');

router.route('/')
  .get(protect, getTrips)
  .post(protect, tripValidationRules, validate, createTrip);

router.get('/all', protect, getAllTrips);

router.route('/:id')
  .get(protect, getTrip)
  .put(protect, tripUpdateValidationRules, validate, updateTrip)
  .delete(protect, deleteTrip);

module.exports = router;
