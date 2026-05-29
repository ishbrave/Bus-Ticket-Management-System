const { body } = require('express-validator');

const passengerValidationRules = [
  body('FullName')
    .trim()
    .notEmpty().withMessage('Full name is required')
    .matches(/^[a-zA-Z\s]+$/).withMessage('Full name can only contain letters and spaces')
    .isLength({ min: 3, max: 100 }).withMessage('Full name must be between 3 and 100 characters'),
  body('PhoneNumber')
    .trim()
    .notEmpty().withMessage('Phone number is required'),
];

module.exports = { passengerValidationRules };
