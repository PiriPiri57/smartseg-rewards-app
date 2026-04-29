import { Bell, Menu, Leaf, CheckCircle, HelpCircle, Users, ArrowRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const weeklyData = [
  { day: 'Mon', score: 65 },
  { day: 'Tue', score: 72 },
  { day: 'Wed', score: 68 },
  { day: 'Thu', score: 80 },
  { day: 'Fri', score: 85 },
  { day: 'Sat', score: 87 },
  { day: 'Sun', score: 87 },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-green-800 text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow-lg">
        {payload[0].value}%
      </div>
    );
  }
  return null;
};

export default function Home({ onNavigate }) {
  return (
    <div className="pb-4">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3">
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-xl hover:bg-green-50 transition-colors">
            <Menu size={20} className="text-green-800" />
          </button>
          <div className="flex items-center gap-2">
            <Leaf size={22} className="text-green-600" fill="#4caf50" />
            <h1 className="text-lg font-bold text-green-900">SmartSeg Rewards</h1>
          </div>
        </div>
        <button className="p-2 rounded-xl hover:bg-green-50 transition-colors relative">
          <Bell size={20} className="text-green-800" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
      </div>

      {/* Community Score Card */}
      <div className="mx-5 mt-2 animate-fade-in-up">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-5 border border-green-100 relative overflow-hidden">
          {/* Decorative leaf */}
          <div className="absolute -top-4 -right-4 opacity-10">
            <Leaf size={100} className="text-green-600" />
          </div>
          
          <div className="flex items-start justify-between relative z-10">
            <div>
              <h2 className="text-base font-bold text-green-900">Green Heights Society</h2>
              <p className="text-xs text-green-600 mt-0.5 font-medium">Community Score</p>
              <div className="mt-3 flex items-end gap-1">
                <span className="text-5xl font-extrabold text-green-800 leading-none">87</span>
                <span className="text-2xl font-bold text-green-600 mb-1">%</span>
              </div>
              <p className="text-sm text-green-600 mt-2 font-medium">
                🎉 Great job! Keep it up!
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg">
                <Leaf size={28} className="text-white" fill="white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Today's Contribution */}
      <div className="mx-5 mt-4 animate-fade-in-up delay-100" style={{ opacity: 0, animationFillMode: 'forwards' }}>
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
          <h3 className="text-sm font-bold text-gray-800 mb-2">Your Contribution Today</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle size={16} className="text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">You've correctly disposed</p>
                <p className="text-sm font-semibold text-gray-800">3 times today</p>
              </div>
            </div>
            <div className="bg-green-100 px-3 py-1.5 rounded-full">
              <span className="text-sm font-bold text-green-700">+15 Points</span>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Performance Chart */}
      <div className="mx-5 mt-4 animate-fade-in-up delay-200" style={{ opacity: 0, animationFillMode: 'forwards' }}>
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-gray-800">Weekly Performance</h3>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-semibold">87%</span>
          </div>
          <div style={{ height: 160 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4caf50" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4caf50" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fill: '#888' }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fill: '#888' }}
                  domain={[0, 100]} 
                  ticks={[0, 25, 50, 75, 100]}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#2e7d32"
                  strokeWidth={2.5}
                  fill="url(#colorScore)"
                  dot={{ r: 3, fill: '#2e7d32', stroke: '#fff', strokeWidth: 2 }}
                  activeDot={{ r: 5, fill: '#2e7d32', stroke: '#fff', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mx-5 mt-4 animate-fade-in-up delay-300" style={{ opacity: 0, animationFillMode: 'forwards' }}>
        <h3 className="text-sm font-bold text-gray-800 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => onNavigate && onNavigate('howitworks')}
            className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col items-center gap-2 
                       hover:shadow-md hover:border-green-200 hover:scale-[1.02] transition-all duration-300 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors">
              <HelpCircle size={20} className="text-green-700" />
            </div>
            <span className="text-xs font-semibold text-gray-700">How It Works</span>
          </button>
          <button 
            className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col items-center gap-2 
                       hover:shadow-md hover:border-green-200 hover:scale-[1.02] transition-all duration-300 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors">
              <Users size={20} className="text-green-700" />
            </div>
            <span className="text-xs font-semibold text-gray-700">Invite Neighbors</span>
          </button>
        </div>
      </div>

      {/* How It Works Section (inline) */}
      <div className="mx-5 mt-5 animate-fade-in-up delay-400" style={{ opacity: 0, animationFillMode: 'forwards' }}>
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-4 border border-green-100">
          <h3 className="text-sm font-bold text-green-800 mb-4 text-center">How It Works</h3>
          <div className="flex items-start justify-between gap-1">
            {[
              { icon: '🗑️', label: 'Segregate', sub: 'Use the smart bin' },
              { icon: '🏅', label: 'Earn Points', sub: 'Get rewarded' },
              { icon: '🏘️', label: 'Build Score', sub: 'Help society' },
              { icon: '🎁', label: 'Redeem', sub: 'Get vouchers' },
            ].map((step, idx) => (
              <div key={idx} className="flex items-center">
                <div className="flex flex-col items-center text-center">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-lg">
                    {step.icon}
                  </div>
                  <span className="text-[10px] font-semibold text-green-800 mt-1.5 leading-tight">{step.label}</span>
                  <span className="text-[8px] text-green-600 leading-tight mt-0.5">{step.sub}</span>
                </div>
                {idx < 3 && (
                  <ArrowRight size={12} className="text-green-400 mx-0.5 mt-[-20px] flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
