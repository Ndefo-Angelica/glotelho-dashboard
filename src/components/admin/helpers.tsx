export const getStatusColor = (status: string) => {
  switch (status) {
    case 'online': return 'bg-green-100 text-green-800 border-green-200';
    case 'busy': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'away': return 'bg-gray-100 text-gray-800 border-gray-200';
    case 'offline': return 'bg-red-100 text-red-800 border-red-200';
    case 'active': return 'bg-green-100 text-green-800 border-green-200';
    case 'inactive': return 'bg-gray-100 text-gray-800 border-gray-200';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

export const getMetricColor = (color: string) => {
  const colors = {
    blue: 'from-[#1e3a8a] to-[#1e40af]',
    amber: 'from-amber-500 to-yellow-500',
    slate: 'from-slate-600 to-slate-700',
    green: 'from-green-500 to-emerald-500'
  };
  return colors[color as keyof typeof colors] || colors.blue;
};