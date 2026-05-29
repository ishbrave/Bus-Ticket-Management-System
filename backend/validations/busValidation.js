const { body } = require('express-validator');

const busValidationRules = [
  body('PlateNumber')
    .trim()
    .notEmpty().withMessage('Plate number is required')
    .matches(/^[A-Za-z]{2,3}\d{3}[A-Za-z]$/).withMessage('Invalid plate format (e.g., RAB123A)')
    .isLength({ max: 20 }).withMessage('Plate number must be at most 20 characters')
    .toUpperCase(),
  body('Model')
    .trim()
    .notEmpty().withMessage('Model is required')
    .matches(/^[a-zA-Z0-9 ]+$/).withMessage('Model can only contain letters, numbers and spaces')
    .isLength({ max: 50 }).withMessage('Model must be at most 50 characters'),
  body('Capacity')
    .isInt({ min: 1, max: 100 }).withMessage('Capacity must be between 1 and 100'),
  body('DriverName')
    .trim()
    .notEmpty().withMessage('Driver name is required')
    .matches(/^[a-zA-Z\s]+$/).withMessage('Driver name can only contain letters and spaces')
    .isLength({ min: 3, max: 100 }).withMessage('Driver name must be between 3 and 100 characters'),
  body('DriverPhone')
    .trim()
    .notEmpty().withMessage('Driver phone is required'),
];

module.exports = { busValidationRules };
