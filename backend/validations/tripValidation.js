const { body } = require('express-validator');
const Trip = require('../models/Trip');

const tripValidationRules = [
  body('TripDate')
    .isISO8601().withMessage('Valid trip date is required')
    .custom((value) => {
      const date = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      date.setHours(0, 0, 0, 0);
      if (date < today) {
        throw new Error('Trip date must be today or a future date');
      }
      return true;
    }),
  body('DepartureTime')
    .trim()
    .notEmpty().withMessage('Departure time is required')
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/).withMessage('Departure time must be in HH:MM format'),
  body('bus')
    .isMongoId().withMessage('Valid bus is required'),
  body('route')
    .isMongoId().withMessage('Valid route is required'),
];

const tripUpdateValidationRules = [
  body('TripDate')
    .optional()
    .isISO8601().withMessage('Valid trip date is required')
    .custom((value) => {
      const date = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      date.setHours(0, 0, 0, 0);
      if (date < today) {
        throw new Error('Trip date must be today or a future date');
      }
      return true;
    }),
  body('DepartureTime')
    .optional()
    .trim()
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/).withMessage('Departure time must be in HH:MM format'),
  body('bus')
    .optional()
    .isMongoId().withMessage('Valid bus is required'),
  body('route')
    .optional()
    .isMongoId().withMessage('Valid route is required'),
  body('AvailableSeats')
    .optional()
    .isInt({ min: 1 }).withMessage('Available seats must be at least 1')
    .custom(async (value, { req }) => {
      const trip = await Trip.findById(req.params.id).populate('bus');
      if (trip && trip.bus && value > trip.bus.Capacity) {
        throw new Error(`Available seats cannot exceed bus capacity (${trip.bus.Capacity})`);
      }
      return true;
    }),
];

module.exports = { tripValidationRules, tripUpdateValidationRules };
