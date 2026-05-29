import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import {
  LayoutDashboard, Bus, Route, MapPin, Users, Ticket, FileBarChart,
  ChevronLeft, ChevronRight, LogOut, Menu, X, BusFront
} from 'lucide-react';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/buses', icon: Bus, label: 'Buses' },
  { to: '/routes', icon: Route, label: 'Routes' },
  { to: '/trips', icon: MapPin, label: 'Trips' },
  { to: '/passengers', icon: Users, label: 'Passengers' },
  { to: '/tickets', icon: Ticket, label: 'Tickets' },
  { to: '/reports', icon: FileBarChart, label: 'Reports' },
];

export default function DashboardLayout({ children, title }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  const currentPage = navItems.find(item => item.to === location.pathname)?.label || title || 'Dashboard';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Desktop Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full bg-white/70 backdrop-blur-xl border-r border-blue-100 z-40 transition-all duration-300 hidden md:block ${sidebarOpen ? 'w-60' : 'w-16'}`}
      >
        <div className="flex items-center justify-between p-4 border-b border-blue-100">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 rounded-lg p-1.5">
                <BusFront className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-gray-800">TransitPro</span>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 hover:bg-blue-50 rounded-lg transition-colors ml-auto"
          >
            {sidebarOpen ? <ChevronLeft className="w-4 h-4 text-gray-500" /> : <ChevronRight className="w-4 h-4 text-gray-500" />}
          </button>
        </div>

        <nav className="p-3 space-y-1">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 transition-colors rounded-xl ${isActive ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'} ${!sidebarOpen ? 'justify-center' : ''}`
              }
            >
              <item.icon className="w-5 h-5 min-w-5" />
              {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-blue-100">
          <button
            onClick={logout}
            className={`flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors w-full ${!sidebarOpen ? 'justify-center' : ''}`}
          >
            <LogOut className="w-5 h-5 min-w-5" />
            {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden sticky top-0 z-30 bg-white/70 backdrop-blur-xl border-b border-blue-100">
        <div className="flex items-center justify-between p-3">
          <button onClick={() => setMobileOpen(true)} className="p-2 hover:bg-blue-50 rounded-lg">
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 rounded-lg p-1">
              <BusFront className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-gray-800">TransitPro</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">{user?.fullName || user?.username}</span>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="fixed left-0 top-0 h-full w-64 bg-white/90 backdrop-blur-xl border-r border-blue-100 z-50 animate-fade-in">
            <div className="flex items-center justify-between p-4 border-b border-blue-100">
              <div className="flex items-center gap-2">
                <div className="bg-blue-600 rounded-lg p-1.5">
                  <BusFront className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-gray-800">TransitPro</span>
              </div>
              <button onClick={() => setMobileOpen(false)} className="p-1.5 hover:bg-blue-50 rounded-lg">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <nav className="p-3 space-y-1">
              {navItems.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${isActive ? 'bg-blue-500 text-white shadow-md' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'}`
                  }
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </NavLink>
              ))}
            </nav>
            <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-blue-100">
              <button
                onClick={logout}
                className="flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors w-full"
              >
                <LogOut className="w-5 h-5" />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className={`${sidebarOpen ? 'md:ml-60' : 'md:ml-16'} transition-all duration-300 pb-20 md:pb-0 flex flex-col min-h-screen`}>
        <div className="hidden md:block sticky top-0 z-30 bg-white/70 backdrop-blur-xl border-b border-blue-100">
          <div className="flex items-center justify-between px-6 py-3">
            <h2 className="text-lg font-semibold text-gray-800">{currentPage}</h2>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">Welcome, {user?.fullName || user?.username}</span>
              <span className="bg-blue-100 text-blue-700 rounded-full px-3 py-1 text-xs font-semibold capitalize">{user?.role || 'user'}</span>
            </div>
          </div>
        </div>

        <div className="flex-1 p-4 md:p-6 animate-fade-in">
          {children}
        </div>

        {/* Footer */}
        <footer className="border-t border-blue-100 bg-white/50 py-6 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
            <div className="flex gap-6">
              <a href="/dashboard" className="hover:text-blue-600 transition-colors">Dashboard</a>
              <a href="/buses" className="hover:text-blue-600 transition-colors">Buses</a>
              <a href="/reports" className="hover:text-blue-600 transition-colors">Reports</a>
            </div>
            <p>Built by TransitPro Rwanda Ltd</p>
            <p>&copy; {new Date().getFullYear()} TransitPro BTMS</p>
          </div>
        </footer>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-t border-blue-100 pb-safe">
        <div className="flex items-center justify-around py-1">
          {navItems.slice(0, 5).map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center py-1 px-2 ${isActive ? 'text-blue-600' : 'text-gray-400'}`
              }
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </NavLink>
          ))}
          <button onClick={logout} className="flex flex-col items-center py-1 px-2 text-gray-400">
            <LogOut className="w-5 h-5" />
            <span className="text-[10px] font-medium">Logout</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
