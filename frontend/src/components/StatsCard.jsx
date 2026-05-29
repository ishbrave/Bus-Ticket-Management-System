const colorMap = {
  blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
  green: { bg: 'bg-green-100', text: 'text-green-600' },
  yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600' },
  red: { bg: 'bg-red-100', text: 'text-red-600' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-600' },
};

export default function StatsCard({ label, value, icon: Icon, color = 'blue' }) {
  const { bg, text } = colorMap[color] || colorMap.blue;

  return (
    <div className="bg-white/70 backdrop-blur-xl rounded-xl border border-blue-100 shadow-lg p-5 flex items-center gap-4">
      <div className={`${bg} rounded-xl p-3`}>
        {Icon && <Icon className={`w-6 h-6 ${text}`} />}
      </div>
      <div>
        <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">{label}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}
