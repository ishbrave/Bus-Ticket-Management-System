const Ticket = require('../models/Ticket');
const Trip = require('../models/Trip');

const getTickets = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const total = await Ticket.countDocuments();
    const tickets = await Ticket.find()
      .populate({ path: 'trip', populate: { path: 'bus route' } })
      .populate('passenger')
      .sort({ BookingDate: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      data: tickets,
      message: 'Tickets fetched',
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
};

const getTicket = async (req, res, next) => {
  try {
    const ticket = await Ticket.findById(req.params.id)
      .populate({ path: 'trip', populate: { path: 'bus route' } })
      .populate('passenger');
    if (!ticket) return res.status(404).json({ success: false, data: null, message: 'Ticket not found' });
    res.json({ success: true, data: ticket, message: 'Ticket fetched' });
  } catch (error) {
    next(error);
  }
};

const createTicket = async (req, res, next) => {
  try {
    const { trip: tripId, SeatNumber } = req.body;

    const trip = await Trip.findById(tripId);
    if (!trip) return res.status(404).json({ success: false, data: null, message: 'Trip not found' });

    if (trip.AvailableSeats <= 0) {
      return res.status(400).json({ success: false, data: null, message: 'No seats available' });
    }

    const existing = await Ticket.findOne({ trip: tripId, SeatNumber });
    if (existing) {
      return res.status(400).json({ success: false, data: null, message: 'Seat already booked' });
    }

    const ticket = await Ticket.create(req.body);

    await Trip.findByIdAndUpdate(tripId, { $inc: { AvailableSeats: -1 } });

    const populated = await Ticket.findById(ticket._id)
      .populate({ path: 'trip', populate: { path: 'bus route' } })
      .populate('passenger');

    res.status(201).json({ success: true, data: populated, message: 'Ticket created' });
  } catch (error) {
    next(error);
  }
};

const updateTicket = async (req, res, next) => {
  try {
    const oldTicket = await Ticket.findById(req.params.id);
    if (!oldTicket) return res.status(404).json({ success: false, data: null, message: 'Ticket not found' });

    const oldStatus = oldTicket.PaymentStatus;

    const ticket = await Ticket.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
      .populate({ path: 'trip', populate: { path: 'bus route' } })
      .populate('passenger');

    if (req.body.PaymentStatus === 'Cancelled' && oldStatus !== 'Cancelled') {
      await Trip.findByIdAndUpdate(ticket.trip._id || ticket.trip, { $inc: { AvailableSeats: +1 } });
    }

    res.json({ success: true, data: ticket, message: 'Ticket updated' });
  } catch (error) {
    next(error);
  }
};

const deleteTicket = async (req, res, next) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ success: false, data: null, message: 'Ticket not found' });

    if (ticket.PaymentStatus !== 'Cancelled') {
      await Trip.findByIdAndUpdate(ticket.trip, { $inc: { AvailableSeats: +1 } });
    }

    await Ticket.findByIdAndDelete(req.params.id);

    res.json({ success: true, data: null, message: 'Ticket deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getTickets, getTicket, createTicket, updateTicket, deleteTicket };
