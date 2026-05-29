import { useState, useEffect } from 'react';
import { passengerAPI } from '../api/endpoints';
import { useUI } from '../hooks/useUI';
import PageHeader from '../components/PageHeader';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import ConfirmModal from '../components/ConfirmModal';
import { Plus } from 'lucide-react';
import { validatePassenger } from '../utils/validations';

const initialForm = { FullName: '', PhoneNumber: '' };

export default function PassengersPage() {
  const { showToast } = useUI();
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
      const res = await passengerAPI.getAll({ page, limit: 10 });
      setPassengers(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) { showToast('Failed to load passengers', 'error'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
  };

  const openCreate = () => { setEditing(null); setForm(initialForm); setErrors({}); setModalOpen(true); };
  const openEdit = (row) => { setEditing(row); setForm({ FullName: row.FullName, PhoneNumber: row.PhoneNumber }); setErrors({}); setModalOpen(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    const validationErrors = validatePassenger(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSaving(true);
    try {
      if (editing) { await passengerAPI.update(editing._id, form); showToast('Passenger updated'); }
      else { await passengerAPI.create(form); showToast('Passenger created'); }
      setModalOpen(false); fetchData();
    } catch (err) { showToast(err.response?.data?.message || 'Save failed', 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try { await passengerAPI.delete(deleting._id); showToast('Passenger deleted'); fetchData(); }
    catch { showToast('Delete failed', 'error'); }
  };

  const inputClass = (field) => `w-full border rounded-xl px-4 py-2.5 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 ${errors[field] ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`;

  const columns = [
    { key: 'FullName', label: 'Full Name', render: (r) => <span className="font-semibold">{r.FullName}</span> },
    { key: 'PhoneNumber', label: 'Phone' },
  ];

  return (
    <div className="animate-fade-in">
      <PageHeader title="Passengers" subtitle="Manage passenger records" action={
        <button onClick={openCreate} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow-lg shadow-blue-200 font-semibold transition-colors">
          <Plus className="w-4 h-4" /> Add Passenger
        </button>
      } />
      <DataTable columns={columns} data={passengers} pagination={pagination} loading={loading} onEdit={openEdit} onDelete={(row) => { setDeleting(row); setConfirmOpen(true); }} />
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Passenger' : 'Add Passenger'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Full Name</label>
            <input name="FullName" value={form.FullName} onChange={handleChange} placeholder="Alice Uwimana" className={inputClass('FullName')} />
            {errors.FullName && <p className="text-red-500 text-xs mt-1">{errors.FullName}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Phone Number</label>
            <input name="PhoneNumber" value={form.PhoneNumber} onChange={handleChange} placeholder="0788111111" className={inputClass('PhoneNumber')} />
            {errors.PhoneNumber && <p className="text-red-500 text-xs mt-1">{errors.PhoneNumber}</p>}
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="border border-blue-200 text-blue-600 hover:bg-blue-50 px-5 py-2.5 rounded-xl font-medium transition-colors">Cancel</button>
            <button type="submit" disabled={saving} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-blue-200 font-medium transition-colors disabled:opacity-60">{saving ? 'Saving...' : editing ? 'Update' : 'Create'}</button>
          </div>
        </form>
      </Modal>
      <ConfirmModal isOpen={confirmOpen} onClose={() => setConfirmOpen(false)} onConfirm={handleDelete} item={deleting?.FullName} message="Are you sure you want to delete this passenger?" />
    </div>
  );
}
