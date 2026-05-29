import { useState } from 'react';
import { reportAPI } from '../api/endpoints';
import { useUI } from '../hooks/useUI';
import { StatusBadge } from '../components/DataTable';
import { Download, FileText, Search, DollarSign, Ticket, Users, Bus } from 'lucide-react';

export default function ReportsPage() {
  const { showToast } = useUI();
  const [activeTab, setActiveTab] = useState('tickets');
  const [ticketData, setTicketData] = useState([]);
  const [salesData, setSalesData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ startDate: '', endDate: '', search: '' });

  const fetchTicketReport = async () => {
    setLoading(true);
    try {
      const res = await reportAPI.getTickets(filters);
      setTicketData(res.data.data || []);
    } catch { showToast('Failed to load report', 'error'); }
    finally { setLoading(false); }
  };

  const fetchDailySales = async () => {
    setLoading(true);
    try {
      const res = await reportAPI.getDailySales(filters);
      setSalesData(res.data.data || []);
    } catch { showToast('Failed to load report', 'error'); }
    finally { setLoading(false); }
  };

  const handleFilter = () => {
    if (activeTab === 'tickets') fetchTicketReport();
    else fetchDailySales();
  };

  const exportCSV = () => {
    const data = activeTab === 'tickets' ? ticketData : salesData;
    if (!data.length) { showToast('No data to export', 'error'); return; }
    const keys = Object.keys(data[0]);
    const csv = [keys.join(','), ...data.map(r => keys.map(k => `"${r[k]}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `${activeTab}_report.csv`; a.click();
    URL.revokeObjectURL(url);
    showToast('CSV exported');
  };

  const totalRevenue = salesData.reduce((sum, r) => sum + (r.TotalAmountPaid || 0), 0);
  const totalTickets = ticketData.length || salesData.reduce((sum, r) => sum + (r.TicketCount || 0), 0);

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Reports</h1>
          <p className="text-gray-400 text-sm">View and export system reports</p>
        </div>
        <div className="flex gap-3">
          <button onClick={exportCSV} className="flex items-center gap-2 border border-blue-200 text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-xl transition-colors">
            <Download className="w-4 h-4" /> CSV
          </button>
          <button onClick={() => { showToast('PDF download feature coming soon', 'info'); }} className="flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-xl shadow-lg shadow-blue-200 transition-colors">
            <FileText className="w-4 h-4" /> Download PDF
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-6 text-white">
          <DollarSign className="w-8 h-8 mb-2 opacity-80" />
          <p className="text-2xl font-bold">RWF {totalRevenue.toLocaleString()}</p>
          <p className="text-sm text-white/70">Total Revenue</p>
        </div>
        <div className="bg-white/70 backdrop-blur-xl rounded-xl border border-blue-100 shadow-lg p-5">
          <Ticket className="w-6 h-6 text-blue-600 mb-2" />
          <p className="text-2xl font-bold text-gray-800">{totalTickets}</p>
          <p className="text-sm text-gray-400">Total Tickets</p>
        </div>
        <div className="bg-white/70 backdrop-blur-xl rounded-xl border border-blue-100 shadow-lg p-5">
          <Users className="w-6 h-6 text-purple-600 mb-2" />
          <p className="text-2xl font-bold text-gray-800">{ticketData.length || '-'}</p>
          <p className="text-sm text-gray-400">Records Loaded</p>
        </div>
        <div className="bg-white/70 backdrop-blur-xl rounded-xl border border-blue-100 shadow-lg p-5">
          <Bus className="w-6 h-6 text-green-600 mb-2" />
          <p className="text-2xl font-bold text-gray-800">{activeTab === 'tickets' ? 'Ticket' : 'Daily Sales'}</p>
          <p className="text-sm text-gray-400">Report Type</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        <button onClick={() => { setActiveTab('tickets'); setTicketData([]); }} className={`px-4 py-2 rounded-xl font-medium transition-colors ${activeTab === 'tickets' ? 'bg-blue-500 text-white shadow-md' : 'bg-white/70 border border-blue-100 text-gray-600 hover:bg-blue-50'}`}>Ticket Report</button>
        <button onClick={() => { setActiveTab('daily'); setSalesData([]); }} className={`px-4 py-2 rounded-xl font-medium transition-colors ${activeTab === 'daily' ? 'bg-blue-500 text-white shadow-md' : 'bg-white/70 border border-blue-100 text-gray-600 hover:bg-blue-50'}`}>Daily Sales Report</button>
      </div>

      {/* Filters */}
      <div className="bg-white/70 backdrop-blur-xl rounded-xl border border-blue-100 shadow-lg p-4 mb-4">
        <div className="flex flex-wrap gap-3 items-end">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Start Date</label>
            <input type="date" value={filters.startDate} onChange={(e) => setFilters({ ...filters, startDate: e.target.value })} className="border border-blue-100 rounded-xl px-3 py-2 bg-white/80 focus:outline-none focus:ring-2 focus:ring-blue-300 text-gray-800 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">End Date</label>
            <input type="date" value={filters.endDate} onChange={(e) => setFilters({ ...filters, endDate: e.target.value })} className="border border-blue-100 rounded-xl px-3 py-2 bg-white/80 focus:outline-none focus:ring-2 focus:ring-blue-300 text-gray-800 text-sm" />
          </div>
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input type="text" placeholder="Search by passenger or plate..." value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} className="w-full border border-blue-100 rounded-xl px-4 py-2 pl-10 bg-white/80 focus:outline-none focus:ring-2 focus:ring-blue-300 text-gray-800 text-sm" />
          </div>
          <button onClick={handleFilter} disabled={loading} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl shadow-lg shadow-blue-200 font-medium transition-colors text-sm disabled:opacity-60">
            {loading ? 'Loading...' : 'Filter'}
          </button>
        </div>
      </div>

      {/* Ticket Report Table */}
      {activeTab === 'tickets' && (
        <div className="bg-white/70 backdrop-blur-xl rounded-xl border border-blue-100 shadow-lg overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-blue-500/10 text-blue-700 text-xs uppercase tracking-wider">
                <th className="px-4 py-3 text-left">Passenger</th>
                <th className="px-4 py-3 text-left">Plate Number</th>
                <th className="px-4 py-3 text-left">Route</th>
                <th className="px-4 py-3 text-left">Trip Date</th>
                <th className="px-4 py-3 text-left">Seat</th>
                <th className="px-4 py-3 text-left">Amount</th>
                <th className="px-4 py-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {ticketData.length === 0 && !loading && (
                <tr><td colSpan={7} className="px-4 py-12 text-center text-gray-400">No data. Apply filters to load the report.</td></tr>
              )}
              {loading && (
                <tr><td colSpan={7} className="px-4 py-12 text-center text-gray-400">Loading...</td></tr>
              )}
              {ticketData.map((r, i) => (
                <tr key={r._id || i} className="hover:bg-blue-50/50 transition-colors border-b border-blue-50">
                  <td className="px-4 py-3 text-sm text-gray-800 font-medium">{r.PassengerName}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{r.PlateNumber}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{r.Route}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{r.TripDate instanceof Date ? r.TripDate.toLocaleDateString() : new Date(r.TripDate).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{r.SeatNumber}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">RWF {r.AmountPaid?.toLocaleString()}</td>
                  <td className="px-4 py-3"><StatusBadge status={r.PaymentStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Daily Sales Report */}
      {activeTab === 'daily' && (
        <div className="bg-white/70 backdrop-blur-xl rounded-xl border border-blue-100 shadow-lg overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-blue-500/10 text-blue-700 text-xs uppercase tracking-wider">
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Route</th>
                <th className="px-4 py-3 text-left">Tickets Sold</th>
                <th className="px-4 py-3 text-left">Total Revenue</th>
              </tr>
            </thead>
            <tbody>
              {salesData.length === 0 && !loading && (
                <tr><td colSpan={4} className="px-4 py-12 text-center text-gray-400">No data. Apply filters to load the report.</td></tr>
              )}
              {loading && (
                <tr><td colSpan={4} className="px-4 py-12 text-center text-gray-400">Loading...</td></tr>
              )}
              {salesData.map((r, i) => (
                <tr key={i} className="hover:bg-blue-50/50 transition-colors border-b border-blue-50">
                  <td className="px-4 py-3 text-sm text-gray-800">{r.TripDate}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{r.Route}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{r.TicketCount}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 font-semibold">RWF {r.TotalAmountPaid?.toLocaleString()}</td>
                </tr>
              ))}
              {salesData.length > 0 && (
                <tr className="bg-blue-50/30 font-semibold">
                  <td colSpan={2} className="px-4 py-3 text-sm text-gray-800">Total</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{salesData.reduce((s, r) => s + (r.TicketCount || 0), 0)}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">RWF {salesData.reduce((s, r) => s + (r.TotalAmountPaid || 0), 0).toLocaleString()}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
