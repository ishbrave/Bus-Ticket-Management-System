import { useState, useEffect } from 'react';
import { busAPI } from '../api/endpoints';
import { useUI } from '../hooks/useUI';
import PageHeader from '../components/PageHeader';
import DataTable, { StatusBadge } from '../components/DataTable';
import Modal from '../components/Modal';
import ConfirmModal from '../components/ConfirmModal';
import { Plus, Bus } from 'lucide-react';
import { validateBus } from '../utils/validations';

const initialForm = { PlateNumber: '', Model: '', Capacity: '', DriverName: '', DriverPhone: '' };

export default function BusesPage() {
  const { showToast } = useUI();
  const [buses, setBuses] = useState([]);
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
      const res = await busAPI.getAll({ page, limit: 10 });
      setBuses(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      showToast('Failed to load buses', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
  };

  const openCreate = () => {
    setEditing(null);
    setForm(initialForm);
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (row) => {
    setEditing(row);
    setForm({
      PlateNumber: row.PlateNumber,
      Model: row.Model,
      Capacity: row.Capacity,
      DriverName: row.DriverName,
      DriverPhone: row.DriverPhone,
    });
    setErrors({});
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const validationErrors = validateBus(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSaving(true);
    try {
      if (editing) {
        await busAPI.update(editing._id, form);
        showToast('Bus updated');
      } else {
        await busAPI.create(form);
        showToast('Bus created');
      }
      setModalOpen(false);
      fetchData();
    } catch (err) {
      showToast(err.response?.data?.message || 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await busAPI.delete(deleting._id);
      showToast('Bus deleted');
      fetchData();
    } catch (err) {
      showToast('Delete failed', 'error');
    }
  };

  const columns = [
    { key: 'PlateNumber', label: 'Plate Number', render: (r) => <span className="font-semibold">{r.PlateNumber}</span> },
    { key: 'Model', label: 'Model' },
    { key: 'Capacity', label: 'Capacity', render: (r) => `${r.Capacity} seats` },
    { key: 'DriverName', label: 'Driver' },
    { key: 'DriverPhone', label: 'Driver Phone' },
  ];

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Buses"
        subtitle="Manage your bus fleet"
        action={
          <button onClick={openCreate} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow-lg shadow-blue-200 font-semibold transition-colors">
            <Plus className="w-4 h-4" /> Add Bus
          </button>
        }
      />

      <DataTable
        columns={columns}
        data={buses}
        pagination={pagination}
        loading={loading}
        onEdit={openEdit}
        onDelete={(row) => { setDeleting(row); setConfirmOpen(true); }}
      />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Bus' : 'Add Bus'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Plate Number</label>
            <input name="PlateNumber" value={form.PlateNumber} onChange={handleChange} placeholder="RAB123A" className={`w-full border rounded-xl px-4 py-2.5 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 uppercase ${errors.PlateNumber ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`} />
            {errors.PlateNumber && <p className="text-red-500 text-xs mt-1">{errors.PlateNumber}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Model</label>
            <input name="Model" value={form.Model} onChange={handleChange} placeholder="Toyota Hiace" className={`w-full border rounded-xl px-4 py-2.5 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 ${errors.Model ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`} />
            {errors.Model && <p className="text-red-500 text-xs mt-1">{errors.Model}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Capacity (seats)</label>
            <input name="Capacity" type="number" value={form.Capacity} onChange={handleChange} placeholder="30" className={`w-full border rounded-xl px-4 py-2.5 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 ${errors.Capacity ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`} />
            {errors.Capacity && <p className="text-red-500 text-xs mt-1">{errors.Capacity}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Driver Name</label>
            <input name="DriverName" value={form.DriverName} onChange={handleChange} placeholder="Jean Pierre" className={`w-full border rounded-xl px-4 py-2.5 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 ${errors.DriverName ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`} />
            {errors.DriverName && <p className="text-red-500 text-xs mt-1">{errors.DriverName}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Driver Phone</label>
            <input name="DriverPhone" value={form.DriverPhone} onChange={handleChange} placeholder="0788123456" className={`w-full border rounded-xl px-4 py-2.5 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 ${errors.DriverPhone ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`} />
            {errors.DriverPhone && <p className="text-red-500 text-xs mt-1">{errors.DriverPhone}</p>}
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="border border-blue-200 text-blue-600 hover:bg-blue-50 px-5 py-2.5 rounded-xl font-medium transition-colors">Cancel</button>
            <button type="submit" disabled={saving} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-blue-200 font-medium transition-colors disabled:opacity-60">
              {saving ? 'Saving...' : editing ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmModal isOpen={confirmOpen} onClose={() => setConfirmOpen(false)} onConfirm={handleDelete} item={deleting?.PlateNumber} message="Are you sure you want to delete this bus?" />
    </div>
  );
}
