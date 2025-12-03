import React, { useState } from 'react';
import { Upload, FileText, Save, Plus, X } from 'lucide-react';

export const ProfileSetup: React.FC = () => {
  const [skills, setSkills] = useState<string[]>(['Python', 'FastAPI', 'React', 'AWS']);
  const [newSkill, setNewSkill] = useState('');

  const addSkill = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newSkill.trim()) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  return (
    <div className="max-w-4xl mx-auto pb-20 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Candidate Profile</h1>
        <p className="text-slate-500">Configure your persona for the AI agent.</p>
      </div>

      <div className="space-y-8">
        {/* Basic Info */}
        <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
            <span className="w-8 h-8 rounded bg-blue-100 text-blue-600 flex items-center justify-center mr-3 text-sm">1</span>
            Core Qualifications
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Years of Experience</label>
              <select className="w-full p-3 border border-slate-200 rounded-lg text-slate-700 outline-none focus:ring-2 focus:ring-blue-500">
                <option>5-7 Years</option>
                <option>8-10 Years</option>
                <option>10+ Years</option>
              </select>
              <p className="text-xs text-orange-600 mt-2 font-medium">
                * Must be 5+ years for this platform.
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Target Role Title</label>
              <input 
                type="text" 
                defaultValue="Senior Backend Engineer"
                className="w-full p-3 border border-slate-200 rounded-lg text-slate-700 outline-none focus:ring-2 focus:ring-blue-500" 
              />
            </div>
          </div>

          <div className="mt-6">
             <label className="block text-sm font-semibold text-slate-700 mb-2">Technical Skills (Press Enter to add)</label>
             <div className="p-3 border border-slate-200 rounded-lg bg-white focus-within:ring-2 focus-within:ring-blue-500 flex flex-wrap gap-2">
                {skills.map(skill => (
                  <span key={skill} className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-sm font-medium flex items-center">
                    {skill}
                    <button onClick={() => removeSkill(skill)} className="ml-1 hover:text-red-500"><X className="w-3 h-3" /></button>
                  </span>
                ))}
                <input 
                  type="text" 
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={addSkill}
                  className="flex-1 outline-none min-w-[120px] bg-transparent text-sm"
                  placeholder="Add skill..."
                />
             </div>
          </div>
        </section>

        {/* Resumes */}
        <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
           <div className="flex justify-between items-center mb-6">
             <h2 className="text-lg font-bold text-slate-800 flex items-center">
               <span className="w-8 h-8 rounded bg-blue-100 text-blue-600 flex items-center justify-center mr-3 text-sm">2</span>
               Resumes
             </h2>
             <button className="text-sm text-blue-600 font-medium flex items-center hover:underline">
               <Plus className="w-4 h-4 mr-1" /> Add Variant
             </button>
           </div>

           <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-blue-300 transition-colors">
                 <div className="flex items-center space-x-3">
                    <div className="p-2 bg-red-100 text-red-600 rounded">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                       <div className="font-semibold text-slate-700">Jane_Doe_Backend_Resume.pdf</div>
                       <div className="text-xs text-slate-500">Primary • Uploaded 2 days ago</div>
                    </div>
                 </div>
                 <div className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded font-medium">Active</div>
              </div>

              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg border-dashed">
                 <div className="flex items-center space-x-3 text-slate-500">
                    <div className="p-2 bg-slate-100 rounded">
                      <Upload className="w-5 h-5" />
                    </div>
                    <span className="text-sm">Drag & drop new resume or browse</span>
                 </div>
              </div>
           </div>
        </section>

        {/* Action Buttons */}
        <div className="flex justify-end pt-4">
           <button className="bg-slate-900 text-white px-6 py-3 rounded-lg font-semibold flex items-center hover:bg-slate-800 transition-colors">
              <Save className="w-4 h-4 mr-2" />
              Save Profile
           </button>
        </div>
      </div>
    </div>
  );
};