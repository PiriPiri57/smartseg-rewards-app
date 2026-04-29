import { ChevronLeft, Coins, ShoppingBag, ShoppingCart, UtensilsCrossed, Gift, Sparkles } from 'lucide-react';
import { useState } from 'react';

const rewards = [
  {
    name: 'Amazon Voucher',
    value: '₹20',
    points: 2000,
    icon: ShoppingBag,
    color: 'from-orange-400 to-orange-600',
    bg: 'bg-orange-50',
    letter: 'a',
    brand: '#FF9900',
  },
  {
    name: 'Flipkart Voucher',
    value: '₹20',
    points: 2000,
    icon: ShoppingCart,
    color: 'from-blue-400 to-blue-600',
    bg: 'bg-blue-50',
    letter: 'f',
    brand: '#2874F0',
  },
  {
    name: 'Swiggy Voucher',
    value: '₹20',
    points: 2000,
    icon: UtensilsCrossed,
    color: 'from-orange-500 to-red-500',
    bg: 'bg-red-50',
    letter: 'S',
    brand: '#FC8019',
  },
];

export default function Rewards() {
  const [redeemingIdx, setRedeemingIdx] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleRedeem = (idx) => {
    setRedeemingIdx(idx);
    setTimeout(() => {
      setRedeemingIdx(null);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }, 1500);
  };

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="flex items-center px-5 py-3">
        <button className="p-2 rounded-xl hover:bg-green-50 transition-colors">
          <ChevronLeft size={20} className="text-green-800" />
        </button>
        <h1 className="text-lg font-bold text-green-900 ml-2">Redeem Rewards</h1>
      </div>

      {/* Points Banner */}
      <div className="mx-5 mt-2 animate-fade-in-up">
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-5 text-center relative overflow-hidden shadow-lg">
          <div className="absolute top-2 left-4 opacity-20"><Sparkles size={20} className="text-white" /></div>
          <div className="absolute bottom-2 right-4 opacity-20"><Gift size={20} className="text-white" /></div>
          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2">
              <Coins size={22} className="text-yellow-300" />
              <span className="text-xl font-bold text-white">2000 Points = ₹20</span>
            </div>
            <p className="text-green-100 text-xs mt-2 font-medium">
              You can redeem in multiples of 2000 Points
            </p>
          </div>
        </div>
      </div>

      {/* Success Toast */}
      {showSuccess && (
        <div className="mx-5 mt-3 animate-scale-in">
          <div className="bg-green-100 border border-green-300 rounded-xl p-3 flex items-center gap-2">
            <Sparkles size={16} className="text-green-600" />
            <p className="text-sm font-semibold text-green-700">Voucher redeemed successfully! 🎉</p>
          </div>
        </div>
      )}

      {/* Available Rewards */}
      <div className="mx-5 mt-5 animate-fade-in-up delay-100" style={{ opacity: 0, animationFillMode: 'forwards' }}>
        <h3 className="text-sm font-bold text-gray-800 mb-3">Available Rewards</h3>
        <div className="space-y-3">
          {rewards.map((reward, idx) => {
            const Icon = reward.icon;
            const isRedeeming = redeemingIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm 
                           hover:shadow-md hover:border-green-100 transition-all duration-300 animate-slide-in-right"
                style={{ opacity: 0, animationFillMode: 'forwards', animationDelay: `${(idx + 1) * 0.1}s` }}
              >
                <div className="flex items-center gap-4">
                  {/* Brand Icon */}
                  <div className={`w-14 h-14 rounded-2xl ${reward.bg} flex items-center justify-center flex-shrink-0 shadow-sm`}
                       style={{ border: `2px solid ${reward.brand}20` }}>
                    <span className="text-2xl font-black" style={{ color: reward.brand }}>
                      {reward.letter}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-gray-800">{reward.name}</h4>
                    <p className="text-xl font-extrabold text-gray-900 mt-0.5">{reward.value}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Coins size={12} className="text-yellow-500" />
                      <span className="text-xs font-semibold text-gray-500">{reward.points} Points</span>
                    </div>
                  </div>

                  {/* Redeem Button */}
                  <button
                    onClick={() => handleRedeem(idx)}
                    disabled={isRedeeming}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 
                      ${isRedeeming 
                        ? 'bg-gray-200 text-gray-500 cursor-wait' 
                        : 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-md hover:shadow-lg hover:from-green-700 hover:to-green-800 active:scale-95 cursor-pointer'
                      }`}
                  >
                    {isRedeeming ? (
                      <span className="flex items-center gap-1">
                        <span className="w-3 h-3 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></span>
                        Wait...
                      </span>
                    ) : 'Redeem Now'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
