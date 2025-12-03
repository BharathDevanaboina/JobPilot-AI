import React, { useState } from 'react';
import { Task } from '../types';
import { polishAnswer } from '../services/geminiService';
import { Wand2, Send, Check, Clock, Loader2, AlertCircle } from 'lucide-react';

export const TaskQueue: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      jobTitle: 'Senior Backend Engineer',
      company: 'TechCorp',
      question: 'Tell us about a time you optimized a slow database query.',
      draftAnswer: 'I had a slow query taking 10 seconds. I looked at the explain plan and added an index on user_id. It went down to 100ms.',
      status: 'pending',
    },
    {
      id: '2',
      jobTitle: 'Product Manager',
      company: 'InnovateInc',
      question: 'How do you prioritize features?',
      draftAnswer: 'I mostly listen to the loudest customers and what sales wants. Sometimes I use RICE scoring if I have time.',
      status: 'pending',
    },
  ]);

  const [processingId, setProcessingId] = useState<string | null>(null);

  const handlePolish = async (task: Task) => {
    setProcessingId(task.id);
    const polished = await polishAnswer(task.question, task.draftAnswer);
    
    setTasks(prev => prev.map(t => 
      t.id === task.id ? { ...t, polishedAnswer: polished, status: 'completed' } : t
    ));
    setProcessingId(null);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Custom Answer Queue</h1>
          <p className="text-slate-500">Collaborate with AI to handle specific application questions.</p>
        </div>
        <button className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors flex items-center">
          <Clock className="w-4 h-4 mr-2" />
          Pending Tasks ({tasks.filter(t => t.status === 'pending').length})
        </button>
      </div>

      <div className="grid gap-6">
        {tasks.map((task) => (
          <div key={task.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded uppercase">
                  {task.jobTitle}
                </span>
                <span className="text-sm text-slate-500">at {task.company}</span>
              </div>
              {task.status === 'completed' ? (
                <span className="flex items-center text-green-600 text-sm font-medium">
                  <Check className="w-4 h-4 mr-1" />
                  Polished
                </span>
              ) : (
                <span className="flex items-center text-orange-500 text-sm font-medium">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  Action Required
                </span>
              )}
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left: Input/Draft */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Question</label>
                  <div className="p-3 bg-slate-50 rounded-lg text-slate-700 text-sm font-medium">
                    {task.question}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Your Draft</label>
                  <textarea 
                    className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none min-h-[120px]"
                    defaultValue={task.draftAnswer}
                    disabled={task.status === 'completed'}
                  />
                </div>
                {task.status === 'pending' && (
                  <button
                    onClick={() => handlePolish(task)}
                    disabled={!!processingId}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                  >
                    {processingId === task.id ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Polishing with Gemini...</span>
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-4 h-4" />
                        <span>Polish with AI</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Right: AI Output */}
              <div className={`space-y-4 ${task.status === 'pending' ? 'opacity-50 grayscale' : ''}`}>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    AI Polished Answer
                  </label>
                  <div className="relative">
                    <div className="w-full p-4 bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 rounded-lg text-slate-700 text-sm leading-relaxed min-h-[200px]">
                      {task.polishedAnswer || "AI output will appear here after processing..."}
                    </div>
                    {task.status === 'completed' && (
                      <div className="absolute top-2 right-2">
                         <div className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-full flex items-center">
                            <Wand2 className="w-3 h-3 mr-1" />
                            Gemini 2.5
                         </div>
                      </div>
                    )}
                  </div>
                </div>
                {task.status === 'completed' && (
                  <button className="w-full bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2">
                    <Send className="w-4 h-4" />
                    <span>Approve & Send</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};