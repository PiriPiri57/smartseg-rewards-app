import { ChevronLeft, Trophy, Medal, Crown, TrendingUp } from 'lucide-react';

const societies = [
  { rank: 1, name: 'Green Heights Society', score: 92, isUser: true },
  { rank: 2, name: 'Eco Residency', score: 88, isUser: false },
  { rank: 3, name: 'Green Valley Apartments', score: 85, isUser: false },
  { rank: 4, name: 'Sunrise Enclave', score: 82, isUser: false },
  { rank: 5, name: 'Palm Springs', score: 78, isUser: false },
  { rank: 6, name: 'Maple Homes', score: 74, isUser: false },
];

const getRankStyle = (rank) => {
  switch (rank) {
    case 1:
      return { bg: 'bg-gradient-to-r from-yellow-50 to-amber-50', border: 'border-yellow-200', badge: 'bg-gradient-to-br from-yellow-400 to-amber-500', text: 'text-yellow-700' };
    case 2:
      return { bg: 'bg-gradient-to-r from-gray-50 to-slate-50', border: 'border-gray-200', badge: 'bg-gradient-to-br from-gray-300 to-gray-400', text: 'text-gray-600' };
    case 3:
      return { bg: 'bg-gradient-to-r from-orange-50 to-amber-50', border: 'border-orange-200', badge: 'bg-gradient-to-br from-orange-300 to-orange-500', text: 'text-orange-600' };
    default:
      return { bg: 'bg-white', border: 'border-gray-100', badge: 'bg-gray-200', text: 'text-gray-500' };
  }
};

export default function Leaderboard() {
  return (
    <div className="pb-4">
      {/* Header */}
      <div className="flex items-center px-5 py-3">
        <button className="p-2 rounded-xl hover:bg-green-50 transition-colors">
          <ChevronLeft size={20} className="text-green-800" />
        </button>
        <h1 className="text-lg font-bold text-green-900 ml-2">Leaderboard</h1>
      </div>

      {/* Trophy Banner */}
      <div className="mx-5 mt-2 animate-fade-in-up">
        <div className="bg-gradient-to-br from-green-700 to-emerald-800 rounded-2xl p-5 relative overflow-hidden shadow-lg">
          <div className="absolute -top-6 -right-6 opacity-10">
            <Trophy size={100} className="text-white" />
          </div>
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-yellow-400/20 flex items-center justify-center">
              <Trophy size={26} className="text-yellow-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Top Performing Societies</h2>
              <p className="text-green-200 text-xs mt-0.5 font-medium">Keep segregating, keep winning!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Rankings */}
      <div className="mx-5 mt-5 space-y-2.5 animate-fade-in-up delay-100" style={{ opacity: 0, animationFillMode: 'forwards' }}>
        {societies.map((society, idx) => {
          const style = getRankStyle(society.rank);
          return (
            <div
              key={idx}
              className={`${style.bg} rounded-2xl p-4 border ${style.border} shadow-sm flex items-center justify-between
                         hover:shadow-md transition-all duration-300 animate-slide-in-right
                         ${society.isUser ? 'ring-2 ring-green-300 ring-offset-1' : ''}`}
              style={{ opacity: 0, animationFillMode: 'forwards', animationDelay: `${(idx + 1) * 0.08}s` }}
            >
              <div className="flex items-center gap-3">
                {/* Rank Badge */}
                <div className={`w-9 h-9 rounded-xl ${style.badge} flex items-center justify-center shadow-sm`}>
                  {society.rank <= 3 ? (
                    society.rank === 1 ? <Crown size={18} className="text-white" /> :
                    <Medal size={18} className="text-white" />
                  ) : (
                    <span className="text-sm font-bold text-gray-600">{society.rank}</span>
                  )}
                </div>

                {/* Name */}
                <div>
                  <p className={`text-sm font-semibold ${society.isUser ? 'text-green-800' : 'text-gray-800'}`}>
                    {society.name}
                  </p>
                  {society.isUser && (
                    <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">
                      Your Society
                    </span>
                  )}
                </div>
              </div>

              {/* Score */}
              <div className="flex items-center gap-1.5">
                <TrendingUp size={14} className={style.text} />
                <span className={`text-lg font-extrabold ${style.text}`}>{society.score}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
