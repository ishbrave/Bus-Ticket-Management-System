const Ticket = require('../models/Ticket');
const Trip = require('../models/Trip');
const Bus = require('../models/Bus');
const Route = require('../models/Route');
const Passenger = require('../models/Passenger');

const getTicketReport = async (req, res, next) => {
  try {
    const { startDate, endDate, search } = req.query;
    let match = {};

    if (startDate && endDate) {
      match.BookingDate = {
        $gte: new Date(startDate),
        $lte: new Date(endDate + 'T23:59:59.999Z'),
      };
    }

    const tickets = await Ticket.find(match)
      .populate({ path: 'trip', populate: { path: 'bus route' } })
      .populate('passenger')
      .sort({ BookingDate: -1 });

    let filtered = tickets;

    if (search) {
      const s = search.toLowerCase();
      filtered = tickets.filter(t => {
        const name = t.passenger?.FullName?.toLowerCase() || '';
        const plate = t.trip?.bus?.PlateNumber?.toLowerCase() || '';
        return name.includes(s) || plate.includes(s);
      });
    }

    const data = filtered.map(t => ({
      _id: t._id,
      PassengerName: t.passenger?.FullName || 'N/A',
      PlateNumber: t.trip?.bus?.PlateNumber || 'N/A',
      Route: t.trip?.route ? `${t.trip.route.Departure} → ${t.trip.route.Destination}` : 'N/A',
      TripDate: t.trip?.TripDate || 'N/A',
      SeatNumber: t.SeatNumber,
      AmountPaid: t.AmountPaid,
      PaymentStatus: t.PaymentStatus,
      BookingDate: t.BookingDate,
    }));

    res.json({ success: true, data, message: 'Ticket report generated' });
  } catch (error) {
    next(error);
  }
};

const getDailySalesReport = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;
    let match = {};

    if (startDate && endDate) {
      match.PaymentDate = {
        $gte: new Date(startDate),
        $lte: new Date(endDate + 'T23:59:59.999Z'),
      };
    }

    match.PaymentStatus = { $in: ['Paid', 'Pending'] };

    const tickets = await Ticket.find(match)
      .populate({ path: 'trip', populate: { path: 'route' } })
      .sort({ PaymentDate: -1 });

    const grouped = {};
    tickets.forEach(t => {
      const date = t.PaymentDate ? new Date(t.PaymentDate).toISOString().split('T')[0] : 'N/A';
      const route = t.trip?.route ? `${t.trip.route.Departure} → ${t.trip.route.Destination}` : 'N/A';
      const key = `${date}|${route}`;

      if (!grouped[key]) {
        grouped[key] = { TripDate: date, Route: route, TotalAmountPaid: 0, TicketCount: 0 };
      }
      grouped[key].TotalAmountPaid += t.AmountPaid;
      grouped[key].TicketCount += 1;
    });

    res.json({ success: true, data: Object.values(grouped), message: 'Daily sales report generated' });
  } catch (error) {
    next(error);
  }
};

const getDashboardStats = async (req, res, next) => {
  try {
    const totalBuses = await Bus.countDocuments();
    const totalRoutes = await Route.countDocuments();
    const totalTrips = await Trip.countDocuments();
    const totalPassengers = await Passenger.countDocuments();
    const totalTickets = await Ticket.countDocuments();

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayTickets = await Ticket.find({
      BookingDate: { $gte: today },
    });

    const todayRevenue = todayTickets.reduce((sum, t) => sum + (t.PaymentStatus !== 'Cancelled' ? t.AmountPaid : 0), 0);

    const activeTrips = await Trip.find({ TripDate: { $gte: today } }).countDocuments();

    const pendingPayments = await Ticket.countDocuments({ PaymentStatus: 'Pending' });

    const statusData = await Ticket.aggregate([
      { $group: { _id: '$PaymentStatus', count: { $sum: 1 } } },
    ]);

    const pieData = [
      { name: 'Paid', value: 0, color: '#3b82f6' },
      { name: 'Pending', value: 0, color: '#93c5fd' },
      { name: 'Cancelled', value: 0, color: '#1d4ed8' },
    ];

    statusData.forEach(s => {
      const entry = pieData.find(p => p.name === s._id);
      if (entry) entry.value = s.count;
    });

    const monthlyData = await Ticket.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m', date: '$PaymentDate' } },
          revenue: { $sum: '$AmountPaid' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
      { $limit: 12 },
    ]);

    res.json({
      success: true,
      data: {
        stats: {
          totalBuses,
          totalRoutes,
          totalTrips,
          totalPassengers,
          totalTickets,
          todayRevenue,
          activeTrips,
          pendingPayments,
        },
        pieData,
        monthlyData,
      },
      message: 'Dashboard stats fetched',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getTicketReport, getDailySalesReport, getDashboardStats };
