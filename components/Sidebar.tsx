import React from 'react';
import { 
  LayoutDashboard, 
  ListTodo, 
  Server, 
  Plane, 
  LogOut, 
  Smartphone, 
  UserCircle, 
  Activity 
} from 'lucide-react';
import { View } from '../types';

interface SidebarProps {
  currentView: View;
  onNavigate: (view: View) => void;
  onLogout?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate, onLogout }) => {
  const navItems = [
    { id: View.DASHBOARD, label: 'Mission Control', icon: LayoutDashboard },
    { id: View.MOBILE_FARM, label: 'Device Farming', icon: Smartphone },
    { id: View.TASK_QUEUE, label: 'Answer Queue', icon: ListTodo },
    { id: View.ACTIVITY, label: 'Activity Feed', icon: Activity },
    { id: View.PROFILE, label: 'Profile & Resume', icon: UserCircle },
    { id: View.ARCHITECTURE, label: 'System Specs', icon: Server },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white h-screen flex flex-col fixed left-0 top-0 z-10 shadow-xl border-r border-slate-800">
      <div className="p-6 flex items-center space-x-2 border-b border-slate-800">
        <Plane className="w-8 h-8 text-blue-500" />
        <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          JobPilot AI
        </span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-blue-400'}`} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={onLogout}
          className="w-full flex items-center space-x-3 text-slate-400 hover:text-red-400 hover:bg-slate-800/50 cursor-pointer px-4 py-2 rounded transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">Sign Out</span>
        </button>
        <div className="mt-4 text-xs text-slate-600 px-4 flex justify-between items-center">
          <span>v1.0.0 MVP</span>
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
        </div>
      </div>
    </div>
  );
};