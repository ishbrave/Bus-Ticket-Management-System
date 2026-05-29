import { useState, useEffect } from 'react';
import { tripAPI, busAPI, routeAPI } from '../api/endpoints';
import { useUI } from '../hooks/useUI';
import PageHeader from '../components/PageHeader';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import ConfirmModal from '../components/ConfirmModal';
import { Plus } from 'lucide-react';
import { validateTrip } from '../utils/validations';

const initialForm = { TripDate: '', DepartureTime: '', bus: '', route: '' };

export default function TripsPage() {
  const { showToast } = useUI();
  const [trips, setTrips] = useState([]);
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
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
      const [tripsRes, busesRes, routesRes] = await Promise.all([
        tripAPI.getAll({ page, limit: 10 }),
        busAPI.getAll({ page: 1, limit: 100 }),
        routeAPI.getAll({ page: 1, limit: 100 }),
      ]);
      setTrips(tripsRes.data.data);
      setPagination(tripsRes.data.pagination);
      setBuses(busesRes.data.data);
      setRoutes(routesRes.data.data);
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
      TripDate: row.TripDate ? row.TripDate.split('T')[0] : '',
      DepartureTime: row.DepartureTime,
      bus: row.bus?._id || '',
      route: row.route?._id || '',
    });
    setErrors({}); setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const validationErrors = validateTrip(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSaving(true);
    try {
      if (editing) { await tripAPI.update(editing._id, form); showToast('Trip updated'); }
      else { await tripAPI.create(form); showToast('Trip created'); }
      setModalOpen(false); fetchData();
    } catch (err) { showToast(err.response?.data?.message || 'Save failed', 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try { await tripAPI.delete(deleting._id); showToast('Trip deleted'); fetchData(); }
    catch { showToast('Delete failed', 'error'); }
  };

  const selectClass = (field) => `w-full border rounded-xl px-4 py-2.5 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 ${errors[field] ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`;
  const inputClass = (field) => `w-full border rounded-xl px-4 py-2.5 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 ${errors[field] ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`;

  const columns = [
    { label: 'Date', render: (r) => r.TripDate ? new Date(r.TripDate).toLocaleDateString() : 'N/A' },
    { label: 'Time', render: (r) => r.DepartureTime },
    { label: 'Bus', render: (r) => r.bus?.PlateNumber || 'N/A' },
    { label: 'Route', render: (r) => r.route ? `${r.route.Departure} → ${r.route.Destination}` : 'N/A' },
    { label: 'Available Seats', render: (r) => r.AvailableSeats },
  ];

  return (
    <div className="animate-fade-in">
      <PageHeader title="Trips" subtitle="Schedule and manage bus trips" action={
        <button onClick={openCreate} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow-lg shadow-blue-200 font-semibold transition-colors">
          <Plus className="w-4 h-4" /> Add Trip
        </button>
      } />
      <DataTable columns={columns} data={trips} pagination={pagination} loading={loading} onEdit={openEdit} onDelete={(row) => { setDeleting(row); setConfirmOpen(true); }} />
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Trip' : 'Add Trip'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Trip Date</label>
              <input name="TripDate" type="date" value={form.TripDate} onChange={handleChange} className={inputClass('TripDate')} />
              {errors.TripDate && <p className="text-red-500 text-xs mt-1">{errors.TripDate}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Departure Time</label>
              <input name="DepartureTime" type="time" value={form.DepartureTime} onChange={handleChange} className={inputClass('DepartureTime')} />
              {errors.DepartureTime && <p className="text-red-500 text-xs mt-1">{errors.DepartureTime}</p>}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Bus</label>
            <select name="bus" value={form.bus} onChange={handleChange} className={selectClass('bus')}>
              <option value="">Select Bus</option>
              {buses.map(b => <option key={b._id} value={b._id}>{b.PlateNumber} - {b.Model}</option>)}
            </select>
            {errors.bus && <p className="text-red-500 text-xs mt-1">{errors.bus}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Route</label>
            <select name="route" value={form.route} onChange={handleChange} className={selectClass('route')}>
              <option value="">Select Route</option>
              {routes.map(r => <option key={r._id} value={r._id}>{r.RouteCode} - {r.Departure} → {r.Destination}</option>)}
            </select>
            {errors.route && <p className="text-red-500 text-xs mt-1">{errors.route}</p>}
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="border border-blue-200 text-blue-600 hover:bg-blue-50 px-5 py-2.5 rounded-xl font-medium transition-colors">Cancel</button>
            <button type="submit" disabled={saving} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-blue-200 font-medium transition-colors disabled:opacity-60">{saving ? 'Saving...' : editing ? 'Update' : 'Create'}</button>
          </div>
        </form>
      </Modal>
      <ConfirmModal isOpen={confirmOpen} onClose={() => setConfirmOpen(false)} onConfirm={handleDelete} item={deleting?._id} message="Are you sure you want to delete this trip?" />
    </div>
  );
}
