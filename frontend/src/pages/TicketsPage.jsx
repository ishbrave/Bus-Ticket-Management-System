import { useState, useEffect } from 'react';
import { ticketAPI, tripAPI, passengerAPI } from '../api/endpoints';
import { useUI } from '../hooks/useUI';
import PageHeader from '../components/PageHeader';
import DataTable, { StatusBadge } from '../components/DataTable';
import Modal from '../components/Modal';
import ConfirmModal from '../components/ConfirmModal';
import { Plus } from 'lucide-react';
import { validateTicket } from '../utils/validations';

const initialForm = { SeatNumber: '', AmountPaid: '', PaymentDate: '', PaymentStatus: 'Pending', trip: '', passenger: '' };

export default function TicketsPage() {
  const { showToast } = useUI();
  const [tickets, setTickets] = useState([]);
  const [trips, setTrips] = useState([]);
  const [passengers, setPassengers] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const fetchData = async (page = 1) => {
    setLoading(true);
    try {
      const [ticketsRes, tripsRes, passengersRes] = await Promise.all([
        ticketAPI.getAll({ page, limit: 10 }),
        tripAPI.getAllTrips(),
        passengerAPI.getAll({ page: 1, limit: 100 }),
      ]);
      setTickets(ticketsRes.data.data);
      setPagination(ticketsRes.data.pagination);
      setTrips(tripsRes.data.data);
      setPassengers(passengersRes.data.data);
    } catch (err) { showToast('Failed to load data', 'error'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
  };

  const openCreate = () => { setEditing(null); setForm(initialForm); setErrors({}); setModalOpen(true); };
  const openEdit = (row) => {
    setEditing(row);
    setForm({
      SeatNumber: row.SeatNumber,
      AmountPaid: row.AmountPaid,
      PaymentDate: row.PaymentDate ? row.PaymentDate.split('T')[0] : '',
      PaymentStatus: row.PaymentStatus,
      trip: row.trip?._id || '',
      passenger: row.passenger?._id || '',
    });
    setErrors({}); setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const validationErrors = validateTicket(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSaving(true);
    try {
      if (editing) { await ticketAPI.update(editing._id, form); showToast('Ticket updated'); }
      else { await ticketAPI.create(form); showToast('Ticket created'); }
      setModalOpen(false); fetchData();
    } catch (err) { showToast(err.response?.data?.message || 'Save failed', 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try { await ticketAPI.delete(deleting._id); showToast('Ticket deleted'); fetchData(); }
    catch { showToast('Delete failed', 'error'); }
  };

  const selectClass = (field) => `w-full border rounded-xl px-4 py-2.5 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 ${errors[field] ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`;

  const columns = [
    { label: 'Passenger', render: (r) => r.passenger?.FullName || 'N/A', key: 'passengerName' },
    { label: 'Bus', render: (r) => r.trip?.bus?.PlateNumber || 'N/A' },
    { label: 'Route', render: (r) => r.trip?.route ? `${r.trip.route.Departure} → ${r.trip.route.Destination}` : 'N/A' },
    { label: 'Date', render: (r) => r.trip?.TripDate ? new Date(r.trip.TripDate).toLocaleDateString() : 'N/A' },
    { label: 'Seat', render: (r) => r.SeatNumber },
    { label: 'Amount', render: (r) => `RWF ${r.AmountPaid?.toLocaleString()}` },
    { label: 'Status', render: (r) => <StatusBadge status={r.PaymentStatus} /> },
  ];

  return (
    <div className="animate-fade-in">
      <PageHeader title="Tickets" subtitle="Issue and manage bus tickets" action={
        <button onClick={openCreate} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow-lg shadow-blue-200 font-semibold transition-colors">
          <Plus className="w-4 h-4" /> Add Ticket
        </button>
      } />
      <DataTable columns={columns} data={tickets} pagination={pagination} loading={loading} onEdit={openEdit} onDelete={(row) => { setDeleting(row); setConfirmOpen(true); }} />
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Ticket' : 'Add Ticket'} size="xl">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Trip</label>
              <select name="trip" value={form.trip} onChange={handleChange} className={selectClass('trip')}>
                <option value="">Select Trip</option>
                {trips.map(t => <option key={t._id} value={t._id}>{new Date(t.TripDate).toLocaleDateString()} {t.DepartureTime} - {t.bus?.PlateNumber}</option>)}
              </select>
              {errors.trip && <p className="text-red-500 text-xs mt-1">{errors.trip}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Passenger</label>
              <select name="passenger" value={form.passenger} onChange={handleChange} className={selectClass('passenger')}>
                <option value="">Select Passenger</option>
                {passengers.map(p => <option key={p._id} value={p._id}>{p.FullName} - {p.PhoneNumber}</option>)}
              </select>
              {errors.passenger && <p className="text-red-500 text-xs mt-1">{errors.passenger}</p>}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Seat Number</label>
              <input name="SeatNumber" type="number" value={form.SeatNumber} onChange={handleChange} placeholder="1" className={selectClass('SeatNumber')} />
              {errors.SeatNumber && <p className="text-red-500 text-xs mt-1">{errors.SeatNumber}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Amount Paid (RWF)</label>
              <input name="AmountPaid" type="number" value={form.AmountPaid} onChange={handleChange} placeholder="3000" className={selectClass('AmountPaid')} />
              {errors.AmountPaid && <p className="text-red-500 text-xs mt-1">{errors.AmountPaid}</p>}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Payment Date</label>
              <input name="PaymentDate" type="date" value={form.PaymentDate} onChange={handleChange} className={selectClass('PaymentDate')} />
              {errors.PaymentDate && <p className="text-red-500 text-xs mt-1">{errors.PaymentDate}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Payment Status</label>
              <select name="PaymentStatus" value={form.PaymentStatus} onChange={handleChange} className={selectClass('PaymentStatus')}>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Cancelled">Cancelled</option>
              </select>
              {errors.PaymentStatus && <p className="text-red-500 text-xs mt-1">{errors.PaymentStatus}</p>}
            </div>
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="border border-blue-200 text-blue-600 hover:bg-blue-50 px-5 py-2.5 rounded-xl font-medium transition-colors">Cancel</button>
            <button type="submit" disabled={saving} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-blue-200 font-medium transition-colors disabled:opacity-60">{saving ? 'Saving...' : editing ? 'Update' : 'Create'}</button>
          </div>
        </form>
      </Modal>
      <ConfirmModal isOpen={confirmOpen} onClose={() => setConfirmOpen(false)} onConfirm={handleDelete} item={`Seat #${deleting?.SeatNumber}`} message="Are you sure you want to delete this ticket?" />
    </div>
  );
}
