import { ChevronLeft, Coins, Leaf, CheckCircle, Sparkles, Recycle, Droplets } from 'lucide-react';

const activities = [
  { 
    type: 'Correct Dry Waste', 
    points: '+5 Points', 
    time: 'Today, 10:30 AM', 
    icon: Recycle, 
    color: 'bg-amber-100', 
    iconColor: 'text-amber-600' 
  },
  { 
    type: 'Correct Wet Waste', 
    points: '+10 Points', 
    time: 'Today, 09:15 AM', 
    icon: Droplets, 
    color: 'bg-green-100', 
    iconColor: 'text-green-600' 
  },
  { 
    type: 'Perfect Day Bonus', 
    points: '+20 Points', 
    time: 'Yesterday, 08:00 PM', 
    icon: Sparkles, 
    color: 'bg-purple-100', 
    iconColor: 'text-purple-600' 
  },
  { 
    type: 'Correct Dry Waste', 
    points: '+5 Points', 
    time: 'Yesterday, 06:45 PM', 
    icon: Recycle, 
    color: 'bg-amber-100', 
    iconColor: 'text-amber-600' 
  },
  { 
    type: 'Correct Wet Waste', 
    points: '+10 Points', 
    time: 'Yesterday, 05:20 PM', 
    icon: Droplets, 
    color: 'bg-green-100', 
    iconColor: 'text-green-600' 
  },
];

export default function Points() {
  return (
    <div className="pb-4">
      {/* Header */}
      <div className="flex items-center px-5 py-3">
        <button className="p-2 rounded-xl hover:bg-green-50 transition-colors">
          <ChevronLeft size={20} className="text-green-800" />
        </button>
        <h1 className="text-lg font-bold text-green-900 ml-2">My Points</h1>
      </div>

      {/* Points Balance Card */}
      <div className="mx-5 mt-2 animate-fade-in-up">
        <div className="bg-gradient-to-br from-green-700 to-green-900 rounded-2xl p-6 relative overflow-hidden shadow-xl">
          {/* Decorative elements */}
          <div className="absolute top-4 right-4 opacity-15">
            <Leaf size={80} className="text-white" />
          </div>
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-white/5 rounded-full"></div>
          
          <div className="relative z-10">
            <p className="text-green-200 text-sm font-medium mb-1">Your Points Balance</p>
            <div className="flex items-center gap-2 mt-2">
              <Coins size={28} className="text-yellow-400" />
              <span className="text-4xl font-extrabold text-white">2,000</span>
              <span className="text-lg text-green-200 font-medium">Points</span>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="text-2xl font-bold text-white">= ₹20</span>
            </div>
            <div className="mt-3 pt-3 border-t border-white/20">
              <p className="text-xs text-green-200 font-medium">2000 Points = ₹20 &nbsp;·&nbsp; 1 Point = ₹0.01</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mx-5 mt-5 animate-fade-in-up delay-100" style={{ opacity: 0, animationFillMode: 'forwards' }}>
        <h3 className="text-sm font-bold text-gray-800 mb-3">Recent Activity</h3>
        <div className="space-y-2.5">
          {activities.map((activity, idx) => {
            const Icon = activity.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl p-3.5 border border-gray-100 shadow-sm flex items-center justify-between 
                           hover:shadow-md hover:border-green-100 transition-all duration-300 animate-slide-in-right"
                style={{ opacity: 0, animationFillMode: 'forwards', animationDelay: `${(idx + 1) * 0.08}s` }}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl ${activity.color} flex items-center justify-center`}>
                    <Icon size={17} className={activity.iconColor} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{activity.type}</p>
                    <p className="text-[11px] text-gray-400 mt-0.5">{activity.time}</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-green-600">{activity.points}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
