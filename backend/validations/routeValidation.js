const { body } = require('express-validator');

const routeValidationRules = [
  body('RouteCode')
    .trim()
    .notEmpty().withMessage('Route code is required')
    .matches(/^[A-Za-z0-9]+$/).withMessage('Route code can only contain letters and numbers')
    .isLength({ max: 20 }).withMessage('Route code must be at most 20 characters')
    .toUpperCase(),
  body('Departure')
    .trim()
    .notEmpty().withMessage('Departure is required')
    .matches(/^[a-zA-Z\s]+$/).withMessage('Departure can only contain letters and spaces')
    .isLength({ min: 3 }).withMessage('Departure must be at least 3 characters'),
  body('Destination')
    .trim()
    .notEmpty().withMessage('Destination is required')
    .matches(/^[a-zA-Z\s]+$/).withMessage('Destination can only contain letters and spaces')
    .isLength({ min: 3 }).withMessage('Destination must be at least 3 characters')
    .custom((value, { req }) => {
      if (value.toLowerCase() === (req.body.Departure || '').toLowerCase()) {
        throw new Error('Destination must not equal Departure');
      }
      return true;
    }),
  body('Distance')
    .isFloat({ min: 1, max: 9999 }).withMessage('Distance must be between 1 and 9999 km'),
  body('TicketPrice')
    .isFloat({ min: 100 }).withMessage('Ticket price must be at least 100 RWF'),
];

module.exports = { routeValidationRules };
