const { body } = require('express-validator');
const Trip = require('../models/Trip');

const ticketValidationRules = [
  body('SeatNumber')
    .isInt({ min: 1 }).withMessage('Seat number must be at least 1')
    .custom(async (value, { req }) => {
      const trip = await Trip.findById(req.body.trip).populate('bus');
      if (!trip) throw new Error('Trip not found');
      if (trip.bus && value > trip.bus.Capacity) {
        throw new Error(`Seat number cannot exceed bus capacity (${trip.bus.Capacity})`);
      }
      return true;
    }),
  body('AmountPaid')
    .isFloat({ min: 0 }).withMessage('Amount paid must be non-negative'),
  body('PaymentDate')
    .isISO8601().withMessage('Valid payment date is required')
    .custom((value) => {
      const date = new Date(value);
      const today = new Date();
      today.setHours(23, 59, 59, 999);
      if (date > today) {
        throw new Error('Payment date must not be in the future');
      }
      return true;
    }),
  body('PaymentStatus')
    .isIn(['Paid', 'Pending', 'Cancelled']).withMessage('Payment status must be Paid, Pending, or Cancelled'),
  body('trip')
    .isMongoId().withMessage('Valid trip is required'),
  body('passenger')
    .isMongoId().withMessage('Valid passenger is required'),
];

module.exports = { ticketValidationRules };
