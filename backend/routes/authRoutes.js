const express = require('express');
const router = express.Router();
const { login, register, findSecurityQuestion, resetPassword, getMe, logout } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { loginValidation, registerValidation, forgotPasswordValidation, resetPasswordValidation } = require('../validations/authValidation');

router.post('/login', loginValidation, validate, login);
router.post('/register', registerValidation, validate, register);
router.post('/forgot-password', forgotPasswordValidation, validate, findSecurityQuestion);
router.post('/reset-password', resetPasswordValidation, validate, resetPassword);
router.get('/me', protect, getMe);
router.post('/logout', protect, logout);

module.exports = router;
