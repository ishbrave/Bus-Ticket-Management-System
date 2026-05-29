import { useState, useEffect } from 'react';
import { reportAPI } from '../api/endpoints';
import StatsCard from '../components/StatsCard';
import {
  Bus, Route, MapPin, Users, Ticket, DollarSign, Clock, AlertTriangle
} from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#dbeafe', '#93c5fd', '#60a5fa', '#3b82f6', '#2563eb', '#1d4ed8'];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await reportAPI.getDashboard();
        if (res.data.success) setData(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="border border-blue-100 shadow-lg bg-white/90 backdrop-blur-sm rounded-xl p-3">
          <p className="text-sm font-semibold text-gray-800">{payload[0].name}</p>
          <p className="text-sm text-gray-600">{payload[0].value} tickets</p>
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="animate-fade-in">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="animate-pulse bg-gray-200 rounded-xl h-24" />
          ))}
        </div>
      </div>
    );
  }

  const stats = data?.stats || {};
  const pieData = data?.pieData || [];

  return (
    <div className="animate-fade-in">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Total Buses" value={stats.totalBuses || 0} icon={Bus} color="blue" />
        <StatsCard label="Total Routes" value={stats.totalRoutes || 0} icon={Route} color="purple" />
        <StatsCard label="Active Trips" value={stats.activeTrips || 0} icon={MapPin} color="green" />
        <StatsCard label="Total Passengers" value={stats.totalPassengers || 0} icon={Users} color="blue" />
        <StatsCard label="Total Tickets" value={stats.totalTickets || 0} icon={Ticket} color="yellow" />
        <StatsCard label="Today's Revenue" value={`RWF ${(stats.todayRevenue || 0).toLocaleString()}`} icon={DollarSign} color="green" />
        <StatsCard label="Total Trips" value={stats.totalTrips || 0} icon={Clock} color="orange" />
        <StatsCard label="Pending Payments" value={stats.pendingPayments || 0} icon={AlertTriangle} color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="bg-white/70 backdrop-blur-xl rounded-xl border border-blue-100 shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Payment Status</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                dataKey="value"
                nameKey="name"
              >
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={entry.color || COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                layout="horizontal"
                verticalAlign="bottom"
                align="center"
                formatter={(value) => <span className="text-sm text-gray-600">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white/70 backdrop-blur-xl rounded-xl border border-blue-100 shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Summary</h3>
          <div className="space-y-4">
            {[
              { label: 'Total Buses', value: stats.totalBuses || 0, color: '#3b82f6' },
              { label: 'Total Routes', value: stats.totalRoutes || 0, color: '#8b5cf6' },
              { label: 'Total Trips', value: stats.totalTrips || 0, color: '#f59e0b' },
              { label: 'Total Passengers', value: stats.totalPassengers || 0, color: '#3b82f6' },
              { label: 'Total Tickets Sold', value: stats.totalTickets || 0, color: '#eab308' },
              { label: "Today's Revenue (RWF)", value: (stats.todayRevenue || 0).toLocaleString(), color: '#22c55e' },
              { label: 'Pending Payments', value: stats.pendingPayments || 0, color: '#ef4444' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between py-1">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-gray-600">{item.label}</span>
                </div>
                <span className="text-sm font-semibold text-gray-800">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
