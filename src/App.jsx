import { useState } from 'react';
import './index.css';
import Home from './pages/Home';
import Points from './pages/Points';
import Rewards from './pages/Rewards';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import BottomNav from './components/BottomNav';
import StatusBar from './components/StatusBar';

function App() {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home onNavigate={setActivePage} />;
      case 'points':
        return <Points />;
      case 'rewards':
        return <Rewards />;
      case 'leaderboard':
        return <Leaderboard />;
      case 'profile':
        return <Profile />;
      default:
        return <Home onNavigate={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen flex items-start justify-center py-4 md:py-8 px-4">
      <div className="w-full max-w-[420px] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden relative"
           style={{ minHeight: '780px', maxHeight: '850px', boxShadow: '0 25px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)' }}>
        {/* Status Bar */}
        <StatusBar />

        {/* Page Content */}
        <div className="overflow-y-auto" style={{ height: 'calc(850px - 44px - 70px)' }}>
          <div className="animate-fade-in">
            {renderPage()}
          </div>
        </div>

        {/* Bottom Navigation */}
        <BottomNav activePage={activePage} onNavigate={setActivePage} />
      </div>
    </div>
  );
}

export default App;
