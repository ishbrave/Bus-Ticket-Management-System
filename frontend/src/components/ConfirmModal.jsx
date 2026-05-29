import { AlertTriangle } from 'lucide-react';

export default function ConfirmModal({ isOpen, onClose, onConfirm, message = 'Are you sure? This cannot be undone.', item }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center animate-fade-in">
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white/90 backdrop-blur-xl rounded-2xl border border-red-100 shadow-2xl p-6 w-full max-w-sm mx-4">
        <div className="text-center">
          <div className="bg-red-100 rounded-full p-3 w-14 h-14 mx-auto mb-4 flex items-center justify-center">
            <AlertTriangle className="w-7 h-7 text-red-500" />
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-2">Confirm Delete</h3>
          <p className="text-gray-500 mb-6">
            {message} {item && `"${item}"`}
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={onClose}
              className="border border-blue-200 text-blue-600 hover:bg-blue-50 px-5 py-2.5 rounded-xl font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => { onConfirm(); onClose(); }}
              className="bg-red-500 hover:bg-red-600 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-red-200 font-medium transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
