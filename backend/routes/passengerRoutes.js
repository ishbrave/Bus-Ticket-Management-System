const express = require('express');
const router = express.Router();
const { getPassengers, getPassenger, createPassenger, updatePassenger, deletePassenger } = require('../controllers/passengerController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { passengerValidationRules } = require('../validations/passengerValidation');

router.route('/')
  .get(protect, getPassengers)
  .post(protect, passengerValidationRules, validate, createPassenger);

router.route('/:id')
  .get(protect, getPassenger)
  .put(protect, passengerValidationRules, validate, updatePassenger)
  .delete(protect, deletePassenger);

module.exports = router;
