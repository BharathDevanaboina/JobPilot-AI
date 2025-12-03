import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './views/Dashboard';
import { TaskQueue } from './views/TaskQueue';
import { Architecture } from './views/Architecture';
import { LandingPage } from './views/LandingPage';
import { MobileFarm } from './views/MobileFarm';
import { ProfileSetup } from './views/ProfileSetup';
import { ActivityFeed } from './views/ActivityFeed';
import { View } from './types';

function App() {
  const [currentView, setCurrentView] = useState<View>(View.LANDING);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Helper to transition from Landing to App
  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentView(View.DASHBOARD);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView(View.LANDING);
  };

  const renderView = () => {
    switch (currentView) {
      case View.LANDING:
        return <LandingPage onLogin={handleLogin} />;
      case View.DASHBOARD:
        return <Dashboard />;
      case View.TASK_QUEUE:
        return <TaskQueue />;
      case View.MOBILE_FARM:
        return <MobileFarm />;
      case View.PROFILE:
        return <ProfileSetup />;
      case View.ACTIVITY:
        return <ActivityFeed />;
      case View.ARCHITECTURE:
        return <Architecture />;
      default:
        return <Dashboard />;
    }
  };

  // If on landing page (and not logged in), render full width without sidebar
  if (currentView === View.LANDING && !isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-50 font-sans">
        {renderView()}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Sidebar 
        currentView={currentView} 
        onNavigate={setCurrentView} 
        onLogout={handleLogout}
      />
      
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        {renderView()}
      </main>
    </div>
  );
}

export default App;