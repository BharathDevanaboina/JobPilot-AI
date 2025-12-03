import React from 'react';
import { ActivityLog } from '../types';
import { Send, MessageSquare, CheckCircle, Clock, Linkedin } from 'lucide-react';

export const ActivityFeed: React.FC = () => {
  const activities: ActivityLog[] = [
    { id: '1', type: 'HR_REPLY', title: 'Reply from Google Recruiter', subtitle: 'Asked for availability next Tuesday.', timestamp: '10 mins ago', platform: 'LinkedIn' },
    { id: '2', type: 'APPLICATION', title: 'Applied to Senior Backend Engineer', subtitle: 'Netflix via Official Site', timestamp: '2 hours ago', platform: 'LinkedIn' },
    { id: '3', type: 'DM_SENT', title: 'Sent DM to Hiring Manager', subtitle: 'TechLead at Stripe', timestamp: '3 hours ago', platform: 'LinkedIn' },
    { id: '4', type: 'COMMENT', title: 'Commented on "Hiring" Post', subtitle: 'CTO at StartupX', timestamp: '5 hours ago', platform: 'LinkedIn' },
    { id: '5', type: 'APPLICATION', title: 'Applied to Staff Engineer', subtitle: 'Airbnb', timestamp: 'Yesterday', platform: 'Indeed' },
  ];

  const getIcon = (type: string) => {
    switch(type) {
      case 'APPLICATION': return <Send className="w-4 h-4" />;
      case 'HR_REPLY': return <MessageSquare className="w-4 h-4" />;
      case 'DM_SENT': return <CheckCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getColor = (type: string) => {
    switch(type) {
      case 'APPLICATION': return 'bg-blue-100 text-blue-600';
      case 'HR_REPLY': return 'bg-purple-100 text-purple-600';
      case 'DM_SENT': return 'bg-green-100 text-green-600';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
       <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Activity Log</h1>
        <p className="text-slate-500">Live feed of actions taken by your AI agent.</p>
      </div>

      <div className="relative border-l-2 border-slate-200 ml-4 space-y-8">
        {activities.map((item) => (
          <div key={item.id} className="relative pl-8">
            {/* Timeline Dot */}
            <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white ${
               item.type === 'HR_REPLY' ? 'bg-purple-500' : 'bg-slate-300'
            }`}></div>
            
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
               <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center space-x-2">
                     <div className={`p-1.5 rounded ${getColor(item.type)}`}>
                        {getIcon(item.type)}
                     </div>
                     <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${
                        item.type === 'HR_REPLY' ? 'border-purple-200 bg-purple-50 text-purple-700' : 'border-slate-200 bg-slate-50 text-slate-600'
                     }`}>
                        {item.type.replace('_', ' ')}
                     </span>
                  </div>
                  <span className="text-xs text-slate-400 font-medium">{item.timestamp}</span>
               </div>
               
               <h3 className="font-bold text-slate-800">{item.title}</h3>
               <p className="text-sm text-slate-500 mt-1">{item.subtitle}</p>
               
               <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center text-xs text-slate-400">
                     <Linkedin className="w-3 h-3 mr-1 text-blue-700" />
                     Action performed via {item.platform}
                  </div>
                  <button className="text-xs font-medium text-blue-600 hover:text-blue-800">View Details</button>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};