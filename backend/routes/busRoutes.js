const express = require('express');
const router = express.Router();
const { getBuses, getBus, createBus, updateBus, deleteBus } = require('../controllers/busController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { busValidationRules } = require('../validations/busValidation');

router.route('/')
  .get(protect, getBuses)
  .post(protect, busValidationRules, validate, createBus);

router.route('/:id')
  .get(protect, getBus)
  .put(protect, busValidationRules, validate, updateBus)
  .delete(protect, deleteBus);

module.exports = router;
