import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { UIProvider } from './context/UIContext';
import { useAuth } from './hooks/useAuth';
import DashboardLayout from './layouts/DashboardLayout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import BusesPage from './pages/BusesPage';
import RoutesPage from './pages/RoutesPage';
import TripsPage from './pages/TripsPage';
import PassengersPage from './pages/PassengersPage';
import TicketsPage from './pages/TicketsPage';
import ReportsPage from './pages/ReportsPage';
import Toast from './components/Toast';

function ProtectedRoute({ children, title }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="animate-pulse text-gray-400">Loading...</div>
      </div>
    );
  }

  if (!user) return <Navigate to="/auth/login" replace />;

  return <DashboardLayout title={title}>{children}</DashboardLayout>;
}

function PublicRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="animate-pulse text-gray-400">Loading...</div>
      </div>
    );
  }

  if (user) return <Navigate to="/dashboard" replace />;

  return children;
}

function AppContent() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/auth/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/auth/register" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/dashboard" element={<ProtectedRoute title="Dashboard"><Dashboard /></ProtectedRoute>} />
      <Route path="/buses" element={<ProtectedRoute title="Buses"><BusesPage /></ProtectedRoute>} />
      <Route path="/routes" element={<ProtectedRoute title="Routes"><RoutesPage /></ProtectedRoute>} />
      <Route path="/trips" element={<ProtectedRoute title="Trips"><TripsPage /></ProtectedRoute>} />
      <Route path="/passengers" element={<ProtectedRoute title="Passengers"><PassengersPage /></ProtectedRoute>} />
      <Route path="/tickets" element={<ProtectedRoute title="Tickets"><TicketsPage /></ProtectedRoute>} />
      <Route path="/reports" element={<ProtectedRoute title="Reports"><ReportsPage /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <UIProvider>
        <AppContent />
        <Toast />
      </UIProvider>
    </AuthProvider>
  );
}
