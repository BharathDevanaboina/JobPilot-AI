import React from 'react';
import { FarmingDevice } from '../types';
import { Smartphone, RefreshCw, Power, Battery, Wifi, AlertTriangle, PlayCircle, PauseCircle } from 'lucide-react';

export const MobileFarm: React.FC = () => {
  // Mock Data for Devices
  const devices: FarmingDevice[] = [
    { id: 'dev-001', name: 'Pixel 6 Pro - Emu 1', type: 'Emulator', status: 'Active', currentAction: 'Scraping LinkedIn Feed', batteryLevel: 100, lastPing: '2s ago', assignedUser: 'Current User' },
    { id: 'dev-002', name: 'Samsung S22 - Emu 2', type: 'Emulator', status: 'Active', currentAction: 'Sending DM to Recruiter', batteryLevel: 100, lastPing: '5s ago', assignedUser: 'Current User' },
    { id: 'dev-003', name: 'OnePlus 9 - Physical', type: 'Physical', status: 'Idle', currentAction: 'Waiting for tasks', batteryLevel: 84, lastPing: '45s ago', assignedUser: 'Shared Pool' },
    { id: 'dev-004', name: 'Pixel 5 - Emu 3', type: 'Emulator', status: 'Error', currentAction: 'Connection Lost', batteryLevel: 0, lastPing: '15m ago', assignedUser: 'System' },
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Device Farm Monitor</h1>
          <p className="text-slate-500">Real-time status of connected Android nodes automation.</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 text-sm font-medium">
            <RefreshCw className="w-4 h-4" />
            <span>Restart Farm</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium shadow-sm">
            <Smartphone className="w-4 h-4" />
            <span>Add Node</span>
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800 text-white p-4 rounded-xl shadow-sm">
           <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Total Nodes</div>
           <div className="text-3xl font-bold">12</div>
        </div>
        <div className="bg-green-600 text-white p-4 rounded-xl shadow-sm">
           <div className="text-green-100 text-xs font-bold uppercase tracking-wider mb-1">Active & Working</div>
           <div className="text-3xl font-bold">8</div>
        </div>
        <div className="bg-orange-500 text-white p-4 rounded-xl shadow-sm">
           <div className="text-orange-100 text-xs font-bold uppercase tracking-wider mb-1">Idle</div>
           <div className="text-3xl font-bold">3</div>
        </div>
        <div className="bg-red-500 text-white p-4 rounded-xl shadow-sm">
           <div className="text-red-100 text-xs font-bold uppercase tracking-wider mb-1">Offline/Error</div>
           <div className="text-3xl font-bold">1</div>
        </div>
      </div>

      {/* Device Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
        {devices.map((device) => (
          <div key={device.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${
                    device.status === 'Active' ? 'bg-green-100 text-green-600' :
                    device.status === 'Idle' ? 'bg-orange-100 text-orange-600' :
                    'bg-red-100 text-red-600'
                }`}>
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 text-sm">{device.name}</h3>
                  <p className="text-xs text-slate-500">{device.type} • {device.id}</p>
                </div>
              </div>
              <div className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                  device.status === 'Active' ? 'bg-green-100 text-green-700' :
                  device.status === 'Idle' ? 'bg-orange-100 text-orange-700' :
                  'bg-red-100 text-red-700'
              }`}>
                {device.status}
              </div>
            </div>
            
            <div className="p-6 flex-1">
              <div className="space-y-4">
                <div>
                   <label className="text-xs text-slate-400 font-semibold uppercase">Current Task</label>
                   <div className="flex items-center space-x-2 mt-1">
                      {device.status === 'Active' && <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>}
                      <span className="text-sm font-medium text-slate-700">{device.currentAction}</span>
                   </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                   <div className="flex items-center space-x-4">
                      <div className="flex items-center text-slate-500 text-xs">
                        <Battery className="w-3 h-3 mr-1" />
                        {device.batteryLevel}%
                      </div>
                      <div className="flex items-center text-slate-500 text-xs">
                        <Wifi className="w-3 h-3 mr-1" />
                        {device.lastPing}
                      </div>
                   </div>
                   
                   <div className="flex space-x-2">
                     {device.status === 'Active' ? (
                       <button className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded font-medium flex items-center">
                         <PauseCircle className="w-3 h-3 mr-1" /> Pause
                       </button>
                     ) : (
                       <button className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1.5 rounded font-medium flex items-center">
                         <PlayCircle className="w-3 h-3 mr-1" /> Resume
                       </button>
                     )}
                     <button className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-2 py-1.5 rounded font-medium">
                        <Power className="w-3 h-3" />
                     </button>
                   </div>
                </div>
              </div>
            </div>
            
            {/* Visual Stream Placeholder */}
            <div className="h-32 bg-slate-900 relative overflow-hidden flex items-center justify-center group cursor-pointer">
               <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center"></div>
               <div className="z-10 text-slate-400 text-xs font-mono group-hover:text-white transition-colors">
                  [View Live Screen Mirror]
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};