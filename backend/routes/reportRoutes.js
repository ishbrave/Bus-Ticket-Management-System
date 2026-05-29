const express = require('express');
const router = express.Router();
const { getTicketReport, getDailySalesReport, getDashboardStats } = require('../controllers/reportController');
const { protect } = require('../middleware/auth');

router.get('/tickets', protect, getTicketReport);
router.get('/daily-sales', protect, getDailySalesReport);
router.get('/dashboard', protect, getDashboardStats);

module.exports = router;
