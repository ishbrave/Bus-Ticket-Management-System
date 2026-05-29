const express = require('express');
const router = express.Router();
const { getTickets, getTicket, createTicket, updateTicket, deleteTicket } = require('../controllers/ticketController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { ticketValidationRules } = require('../validations/ticketValidation');

router.route('/')
  .get(protect, getTickets)
  .post(protect, ticketValidationRules, validate, createTicket);

router.route('/:id')
  .get(protect, getTicket)
  .put(protect, ticketValidationRules, validate, updateTicket)
  .delete(protect, deleteTicket);

module.exports = router;
