/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Dashboard } from './components/Dashboard';
import { Patients } from './components/Patients';
import { Appointments } from './components/Appointments';
import { Staff } from './components/Staff';
import { Analytics } from './components/Analytics';
import { Community } from './components/Community';
import { Settings } from './components/Settings';
import { Login } from './components/Login';
import { cn } from './lib/utils';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="flex min-h-screen bg-surface text-on-surface font-sans selection:bg-primary/20 selection:text-primary">
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        onLogout={() => setIsLoggedIn(false)} 
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      
      <main className={cn(
        "flex-1 flex flex-col min-w-0 overflow-hidden transition-all duration-300 ease-in-out",
        isSidebarCollapsed ? "ml-20" : "ml-64"
      )}>
        <TopBar currentView={currentView} />
        
        <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar">
          <div className="max-w-[1600px] mx-auto">
            {currentView === 'dashboard' && <Dashboard />}
            {currentView === 'patients' && <Patients />}
            {currentView === 'appointments' && <Appointments />}
            {currentView === 'staff' && <Staff />}
            {currentView === 'analytics' && <Analytics />}
            {currentView === 'community' && <Community />}
            {currentView === 'settings' && <Settings />}
          </div>
        </div>
      </main>
    </div>
  );
}
