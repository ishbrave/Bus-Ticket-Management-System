import { Link } from 'react-router-dom';
import {
  ArrowRight, Bus, Route, Ticket, Users, Shield, BarChart3,
  BusFront, MapPin, Clock, CreditCard, FileText, Headphones
} from 'lucide-react';

const stats = [
  { icon: Bus, value: '50+', label: 'Buses' },
  { icon: Route, value: '15+', label: 'Routes' },
  { icon: BarChart3, value: 'Real-time', label: 'Reports' },
];

const features = [
  { icon: Bus, title: 'Bus Management', description: 'Register and manage your fleet with driver details and capacity tracking.' },
  { icon: MapPin, title: 'Route Planning', description: 'Define routes, set prices, and manage departure/destination points.' },
  { icon: Clock, title: 'Trip Scheduling', description: 'Schedule trips with automatic seat availability management.' },
  { icon: Ticket, title: 'Ticket Booking', description: 'Issue tickets with unique seat numbers and prevent double booking.' },
  { icon: CreditCard, title: 'Payment Tracking', description: 'Track payments with status updates for paid, pending, and cancelled.' },
  { icon: FileText, title: 'Reports & Analytics', description: 'Generate daily sales reports and ticket summaries instantly.' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-blue-600 rounded-lg p-1.5">
                <BusFront className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-gray-800 text-lg">TransitPro</span>
            </Link>
            <div className="flex items-center gap-3">
              <Link
                to="/auth/login"
                className="text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-xl font-medium transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/auth/register"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow-lg shadow-blue-200 font-semibold transition-colors"
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center max-w-3xl mx-auto animate-fade-in">
            <div className="bg-blue-100 text-blue-700 rounded-full px-4 py-1 text-sm font-medium inline-block mb-6">
              Rwanda's Smart Bus Ticketing Solution
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight mb-6">
              Modern Bus Ticket{' '}
              <span className="text-blue-600">Management</span>{' '}
              System
            </h1>
            <p className="text-gray-500 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Streamline your intercity bus operations with real-time seat tracking,
              automated booking, and comprehensive reports — serving Kigali to all districts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/auth/register"
                className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl shadow-lg shadow-blue-200 font-semibold transition-colors text-lg"
              >
                Get Started <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/auth/login"
                className="flex items-center justify-center gap-2 border-2 border-blue-200 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-xl font-semibold transition-colors text-lg"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <div className="grid grid-cols-3 gap-8 text-center">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <stat.icon className="w-8 h-8 text-white" />
                  <span className="text-3xl md:text-4xl font-bold text-white">{stat.value}</span>
                  <span className="text-white/80 text-sm">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
          Everything You Need
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-white/70 backdrop-blur-xl rounded-xl border border-blue-100 shadow-lg shadow-blue-100/30 p-6 hover:shadow-xl transition-shadow"
            >
              <div className="bg-blue-50 rounded-lg p-2 w-fit mb-4">
                <feature.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-blue-100 bg-white/50 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <div className="flex gap-6">
            <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <Link to="/auth/login" className="hover:text-blue-600 transition-colors">Sign In</Link>
            <Link to="/auth/register" className="hover:text-blue-600 transition-colors">Register</Link>
          </div>
          <p>Built for TransitPro Rwanda Ltd</p>
          <p>&copy; {new Date().getFullYear()} TransitPro BTMS</p>
        </div>
      </footer>
    </div>
  );
}
