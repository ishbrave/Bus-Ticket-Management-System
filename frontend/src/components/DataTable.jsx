import { useState, useMemo } from 'react';
import { Edit2, Trash2, FileText, ChevronLeft, ChevronRight } from 'lucide-react';

const statusColors = {
  Available: 'bg-green-100 text-green-700',
  Active: 'bg-green-100 text-green-700',
  Paid: 'bg-green-100 text-green-700',
  Occupied: 'bg-yellow-100 text-yellow-700',
  Pending: 'bg-yellow-100 text-yellow-700',
  Maintenance: 'bg-red-100 text-red-700',
  Cancelled: 'bg-red-100 text-red-700',
  Partial: 'bg-orange-100 text-orange-700',
  'In-Progress': 'bg-orange-100 text-orange-700',
};

export function StatusBadge({ status }) {
  const colorClass = statusColors[status] || 'bg-gray-100 text-gray-700';
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colorClass}`}>
      {status}
    </span>
  );
}

export default function DataTable({ columns, data, pagination, onEdit, onDelete, loading }) {
  const [page, setPage] = useState(pagination?.page || 1);

  const totalPages = pagination?.pages || 1;
  const total = pagination?.total || data?.length || 0;
  const perPage = pagination?.limit || 10;

  const currentData = useMemo(() => {
    if (pagination) return data;
    if (!data) return [];
    const start = (page - 1) * perPage;
    return data.slice(start, start + perPage);
  }, [data, pagination, page, perPage]);

  const pageNumbers = useMemo(() => {
    const pages = [];
    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, page + 2);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }, [page, totalPages]);

  if (loading) {
    return (
      <div className="bg-white/70 backdrop-blur-xl rounded-xl border border-blue-100 shadow-lg p-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex gap-4 mb-4 animate-pulse">
            {columns.map((_, ci) => (
              <div key={ci} className="h-4 bg-gray-200 rounded flex-1" />
            ))}
          </div>
        ))}
      </div>
    );
  }

  if (!currentData || currentData.length === 0) {
    return (
      <div className="bg-white/70 backdrop-blur-xl rounded-xl border border-blue-100 shadow-lg p-6">
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400">No records yet</p>
        </div>
      </div>
    );
  }

  const startItem = pagination ? (page - 1) * perPage + 1 : (page - 1) * perPage + 1;
  const endItem = Math.min(page * perPage, total);

  return (
    <div className="animate-fade-in">
      {/* Desktop Table */}
      <div className="hidden md:block bg-white/70 backdrop-blur-xl rounded-xl border border-blue-100 shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-blue-500/10 text-blue-700 text-xs uppercase tracking-wider">
                {columns.map((col, i) => (
                  <th key={i} className={`px-4 py-3 text-left ${col.hidden ? 'hidden' : ''}`}>
                    {col.label}
                  </th>
                ))}
                {(onEdit || onDelete) && <th className="px-4 py-3 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {currentData.map((row, ri) => (
                <tr key={row._id || ri} className="hover:bg-blue-50/50 transition-colors border-b border-blue-50">
                  {columns.map((col, ci) => (
                    <td key={ci} className={`px-4 py-3 text-gray-800 text-sm ${col.hidden ? 'hidden' : ''}`}>
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                  {(onEdit || onDelete) && (
                    <td className="px-4 py-3 text-right">
                      <div className="flex gap-1 justify-end">
                        {onEdit && (
                          <button onClick={() => onEdit(row)} className="p-1.5 hover:bg-blue-50 rounded-lg transition-colors">
                            <Edit2 className="w-4 h-4 text-blue-500" />
                          </button>
                        )}
                        {onDelete && (
                          <button onClick={() => onDelete(row)} className="p-1.5 hover:bg-red-50 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {currentData.map((row, ri) => (
          <div key={row._id || ri} className="bg-white/70 backdrop-blur-xl rounded-xl border border-blue-100 shadow p-4">
            <div className="grid grid-cols-2 gap-3 mb-3">
              {columns.filter(c => !c.hideMobile).map((col, ci) => (
                <div key={ci}>
                  <p className="text-xs text-gray-400 font-semibold uppercase">{col.label}</p>
                  <p className="text-sm text-gray-800">{col.render ? col.render(row) : row[col.key]}</p>
                </div>
              ))}
            </div>
            {(onEdit || onDelete) && (
              <div className="flex gap-2 pt-2 border-t border-blue-50">
                {onEdit && (
                  <button onClick={() => onEdit(row)} className="flex items-center gap-1 text-blue-600 text-sm px-3 py-1 hover:bg-blue-50 rounded-lg">
                    <Edit2 className="w-3.5 h-3.5" /> Edit
                  </button>
                )}
                {onDelete && (
                  <button onClick={() => onDelete(row)} className="flex items-center gap-1 text-red-500 text-sm px-3 py-1 hover:bg-red-50 rounded-lg">
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-3">
        <p className="text-gray-500 text-sm">
          Showing {startItem} to {endItem} of {total} results
        </p>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="p-1.5 rounded-lg bg-white/70 border border-blue-100 text-gray-600 hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {pageNumbers.map(p => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${p === page ? 'bg-blue-500 text-white' : 'bg-white/70 border border-blue-100 text-gray-600 hover:bg-blue-50'}`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="p-1.5 rounded-lg bg-white/70 border border-blue-100 text-gray-600 hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
