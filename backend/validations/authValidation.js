const { body } = require('express-validator');

const loginValidation = [
  body('username')
    .trim()
    .notEmpty().withMessage('Username is required')
    .matches(/^\S+$/).withMessage('Username must not contain spaces')
    .isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

const registerValidation = [
  body('username')
    .trim()
    .notEmpty().withMessage('Username is required')
    .matches(/^\S+$/).withMessage('Username must not contain spaces')
    .isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
  body('fullName')
    .trim()
    .notEmpty().withMessage('Full name is required'),
  body('phone')
    .trim()
    .notEmpty().withMessage('Phone is required'),
  body('password')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('securityQuestion')
    .notEmpty().withMessage('Security question is required'),
  body('securityAnswer')
    .notEmpty().withMessage('Security answer is required'),
];

const forgotPasswordValidation = [
  body('username')
    .trim()
    .notEmpty().withMessage('Username is required'),
];

const resetPasswordValidation = [
  body('username')
    .trim()
    .notEmpty().withMessage('Username is required'),
  body('securityAnswer')
    .notEmpty().withMessage('Security answer is required'),
  body('newPassword')
    .isLength({ min: 6 }).withMessage('New password must be at least 6 characters'),
];

module.exports = { loginValidation, registerValidation, forgotPasswordValidation, resetPasswordValidation };
