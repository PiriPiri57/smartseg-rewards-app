import { Home, Award, Gift, Trophy, User } from 'lucide-react';

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'points', label: 'Points', icon: Award },
  { id: 'rewards', label: 'Rewards', icon: Gift },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function BottomNav({ activePage, onNavigate }) {
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-2"
         style={{ height: '70px', borderBottomLeftRadius: '2.5rem', borderBottomRightRadius: '2.5rem' }}>
      <div className="flex items-center justify-around h-full">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all duration-300 cursor-pointer
                ${isActive 
                  ? 'text-green-700 scale-110' 
                  : 'text-gray-400 hover:text-green-600 hover:scale-105'
                }`}
            >
              <div className={`p-1.5 rounded-xl transition-all duration-300
                ${isActive ? 'bg-green-50' : ''}`}>
                <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
              </div>
              <span className={`text-[10px] font-medium transition-all duration-300
                ${isActive ? 'font-semibold' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
