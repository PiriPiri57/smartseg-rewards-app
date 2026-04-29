import { Signal, Wifi, Battery } from 'lucide-react';

export default function StatusBar() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: false });

  return (
    <div className="flex items-center justify-between px-7 py-2 bg-white" style={{ height: '44px' }}>
      <span className="text-sm font-semibold text-black">{timeStr}</span>
      <div className="flex items-center gap-1.5">
        <Signal size={14} className="text-black" />
        <Wifi size={14} className="text-black" />
        <Battery size={14} className="text-black" />
      </div>
    </div>
  );
}
