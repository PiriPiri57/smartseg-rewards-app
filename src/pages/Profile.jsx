import { User, Leaf, Award, LogOut, Settings, ChevronRight, Recycle, Droplets, Star } from 'lucide-react';

export default function Profile() {
  return (
    <div className="pb-4">
      {/* Header */}
      <div className="px-5 py-3">
        <h1 className="text-lg font-bold text-green-900">Profile</h1>
      </div>

      {/* Profile Card */}
      <div className="mx-5 mt-2 animate-fade-in-up">
        <div className="bg-gradient-to-br from-green-700 to-green-900 rounded-2xl p-5 relative overflow-hidden shadow-xl">
          <div className="absolute -bottom-8 -right-8 opacity-10">
            <Leaf size={100} className="text-white" />
          </div>
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center ring-2 ring-white/30">
              <User size={30} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Priya Sharma</h2>
              <p className="text-green-200 text-xs font-medium">Flat B-204, Green Heights</p>
              <div className="flex items-center gap-1 mt-1.5">
                <Star size={12} className="text-yellow-400" fill="#fbbf24" />
                <span className="text-xs text-green-100 font-medium">Eco Champion</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mx-5 mt-4 grid grid-cols-3 gap-2.5 animate-fade-in-up delay-100" style={{ opacity: 0, animationFillMode: 'forwards' }}>
        <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm text-center">
          <div className="w-8 h-8 rounded-xl bg-green-100 flex items-center justify-center mx-auto">
            <Award size={16} className="text-green-600" />
          </div>
          <p className="text-lg font-extrabold text-gray-800 mt-2">2,000</p>
          <p className="text-[10px] text-gray-500 font-medium">Total Points</p>
        </div>
        <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm text-center">
          <div className="w-8 h-8 rounded-xl bg-blue-100 flex items-center justify-center mx-auto">
            <Recycle size={16} className="text-blue-600" />
          </div>
          <p className="text-lg font-extrabold text-gray-800 mt-2">142</p>
          <p className="text-[10px] text-gray-500 font-medium">Dry Waste</p>
        </div>
        <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm text-center">
          <div className="w-8 h-8 rounded-xl bg-teal-100 flex items-center justify-center mx-auto">
            <Droplets size={16} className="text-teal-600" />
          </div>
          <p className="text-lg font-extrabold text-gray-800 mt-2">98</p>
          <p className="text-[10px] text-gray-500 font-medium">Wet Waste</p>
        </div>
      </div>

      {/* Menu Items */}
      <div className="mx-5 mt-4 space-y-2 animate-fade-in-up delay-200" style={{ opacity: 0, animationFillMode: 'forwards' }}>
        {[
          { icon: Settings, label: 'Settings', sub: 'Notification & preferences' },
          { icon: Award, label: 'Achievements', sub: '3 badges earned' },
          { icon: Leaf, label: 'My Impact', sub: '12kg waste segregated' },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={idx}
              className="w-full bg-white rounded-xl p-3.5 border border-gray-100 shadow-sm flex items-center justify-between 
                         hover:shadow-md hover:border-green-100 transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center group-hover:bg-green-100 transition-colors">
                  <Icon size={17} className="text-green-700" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-gray-800">{item.label}</p>
                  <p className="text-[11px] text-gray-400">{item.sub}</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-gray-300 group-hover:text-green-500 transition-colors" />
            </button>
          );
        })}
      </div>

      {/* Logout */}
      <div className="mx-5 mt-4 animate-fade-in-up delay-300" style={{ opacity: 0, animationFillMode: 'forwards' }}>
        <button className="w-full bg-red-50 rounded-xl p-3.5 border border-red-100 flex items-center justify-center gap-2 
                           hover:bg-red-100 transition-all duration-300 cursor-pointer">
          <LogOut size={16} className="text-red-500" />
          <span className="text-sm font-semibold text-red-500">Log Out</span>
        </button>
      </div>
    </div>
  );
}
