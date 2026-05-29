import { useUI } from '../hooks/useUI';
import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react';

const typeStyles = {
  success: 'bg-green-500',
  error: 'bg-red-500',
  info: 'bg-blue-500',
};

const typeIcons = {
  success: CheckCircle,
  error: XCircle,
  info: AlertCircle,
};

export default function Toast() {
  const { toast, setToast } = useUI();

  if (!toast) return null;

  const Icon = typeIcons[toast.type] || typeIcons.info;

  return (
    <div className="fixed top-4 right-4 z-[100] animate-fade-in">
      <div className="flex items-center gap-3 bg-white/90 backdrop-blur-xl rounded-xl border border-blue-100 shadow-lg px-4 py-3 pr-3">
        <Icon className={`w-5 h-5 ${toast.type === 'success' ? 'text-green-500' : toast.type === 'error' ? 'text-red-500' : 'text-blue-500'}`} />
        <p className="text-sm text-gray-800 font-medium">{toast.message}</p>
        <button onClick={() => setToast(null)} className="p-0.5 hover:bg-gray-100 rounded">
          <X className="w-4 h-4 text-gray-400" />
        </button>
      </div>
    </div>
  );
}
