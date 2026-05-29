import { useState, useEffect } from 'react';
import { routeAPI } from '../api/endpoints';
import { useUI } from '../hooks/useUI';
import PageHeader from '../components/PageHeader';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import ConfirmModal from '../components/ConfirmModal';
import { Plus } from 'lucide-react';
import { validateRoute } from '../utils/validations';

const initialForm = { RouteCode: '', Departure: '', Destination: '', Distance: '', TicketPrice: '' };

export default function RoutesPage() {
  const { showToast } = useUI();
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
      const res = await routeAPI.getAll({ page, limit: 10 });
      setRoutes(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) { showToast('Failed to load routes', 'error'); }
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
    setForm({ RouteCode: row.RouteCode, Departure: row.Departure, Destination: row.Destination, Distance: row.Distance, TicketPrice: row.TicketPrice });
    setErrors({}); setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const validationErrors = validateRoute(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSaving(true);
    try {
      if (editing) { await routeAPI.update(editing._id, form); showToast('Route updated'); }
      else { await routeAPI.create(form); showToast('Route created'); }
      setModalOpen(false); fetchData();
    } catch (err) { showToast(err.response?.data?.message || 'Save failed', 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try { await routeAPI.delete(deleting._id); showToast('Route deleted'); fetchData(); }
    catch { showToast('Delete failed', 'error'); }
  };

  const inputClass = (field) => `w-full border rounded-xl px-4 py-2.5 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 uppercase ${errors[field] ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`;
  const textClass = (field) => `w-full border rounded-xl px-4 py-2.5 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 ${errors[field] ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`;

  const columns = [
    { key: 'RouteCode', label: 'Code', render: (r) => <span className="font-semibold">{r.RouteCode}</span> },
    { key: 'Departure', label: 'Departure' },
    { key: 'Destination', label: 'Destination' },
    { key: 'Distance', label: 'Distance', render: (r) => `${r.Distance} km` },
    { key: 'TicketPrice', label: 'Price', render: (r) => `RWF ${r.TicketPrice.toLocaleString()}` },
  ];

  return (
    <div className="animate-fade-in">
      <PageHeader title="Routes" subtitle="Manage travel routes and pricing" action={
        <button onClick={openCreate} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow-lg shadow-blue-200 font-semibold transition-colors">
          <Plus className="w-4 h-4" /> Add Route
        </button>
      } />
      <DataTable columns={columns} data={routes} pagination={pagination} loading={loading} onEdit={openEdit} onDelete={(row) => { setDeleting(row); setConfirmOpen(true); }} />
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Route' : 'Add Route'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Route Code</label>
            <input name="RouteCode" value={form.RouteCode} onChange={handleChange} placeholder="KGL-MSN" className={inputClass('RouteCode')} />
            {errors.RouteCode && <p className="text-red-500 text-xs mt-1">{errors.RouteCode}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Departure</label>
              <input name="Departure" value={form.Departure} onChange={handleChange} placeholder="Kigali" className={textClass('Departure')} />
              {errors.Departure && <p className="text-red-500 text-xs mt-1">{errors.Departure}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Destination</label>
              <input name="Destination" value={form.Destination} onChange={handleChange} placeholder="Musanze" className={textClass('Destination')} />
              {errors.Destination && <p className="text-red-500 text-xs mt-1">{errors.Destination}</p>}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Distance (km)</label>
              <input name="Distance" type="number" value={form.Distance} onChange={handleChange} placeholder="90" className={textClass('Distance')} />
              {errors.Distance && <p className="text-red-500 text-xs mt-1">{errors.Distance}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Ticket Price (RWF)</label>
              <input name="TicketPrice" type="number" value={form.TicketPrice} onChange={handleChange} placeholder="3000" className={textClass('TicketPrice')} />
              {errors.TicketPrice && <p className="text-red-500 text-xs mt-1">{errors.TicketPrice}</p>}
            </div>
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="border border-blue-200 text-blue-600 hover:bg-blue-50 px-5 py-2.5 rounded-xl font-medium transition-colors">Cancel</button>
            <button type="submit" disabled={saving} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-blue-200 font-medium transition-colors disabled:opacity-60">{saving ? 'Saving...' : editing ? 'Update' : 'Create'}</button>
          </div>
        </form>
      </Modal>
      <ConfirmModal isOpen={confirmOpen} onClose={() => setConfirmOpen(false)} onConfirm={handleDelete} item={deleting?.RouteCode} message="Are you sure you want to delete this route?" />
    </div>
  );
}
