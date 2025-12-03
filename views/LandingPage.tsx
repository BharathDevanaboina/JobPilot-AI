
import React, { useState } from 'react';
import { 
  Plane, CheckCircle, Smartphone, Globe, MessageSquare, 
  Zap, Shield, ArrowRight, User, Terminal, Cpu, Target, 
  Briefcase, Check, Lock, ChevronRight, Server, Radar,
  Database, Network
} from 'lucide-react';

interface LandingPageProps {
  onLogin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  const [role, setRole] = useState<string[]>([]);
  const [exp, setExp] = useState<string>('5-8');

  const toggleRole = (r: string) => {
    if (role.includes(r)) setRole(role.filter(i => i !== r));
    else setRole([...role, r]);
  };

  const scrollToSignup = () => {
    document.getElementById('signup')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Plane className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">JobPilot AI</span>
          </div>
          <div className="flex items-center space-x-8">
            <div className="hidden md:flex space-x-6 text-sm font-medium text-slate-400">
              <a href="#coverage" className="hover:text-white transition-colors">Coverage</a>
              <a href="#operations" className="hover:text-white transition-colors">Operations</a>
              <a href="#human" className="hover:text-white transition-colors">Expert Review</a>
            </div>
            <div className="flex items-center space-x-4">
              <button onClick={onLogin} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                Login
              </button>
              <button 
                onClick={scrollToSignup}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-all shadow-lg shadow-indigo-900/20"
              >
                Early Access
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <header className="relative pt-32 pb-24 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-900/20 rounded-full blur-[120px] -z-10"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-bold uppercase tracking-wide mb-8">
            <Shield className="w-3 h-3 mr-2" />
            Exclusively for Professionals with 5+ Years Experience
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-white leading-tight">
            Stop Searching. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-400">
              Start Getting Interviews.
            </span>
          </h1>
          
          <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            We perform every step of your job search on your behalf. From secure job scanning to personalized outreach, our hybrid AI + Human system manages your career growth while you focus on your current role.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
               onClick={scrollToSignup}
               className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 rounded-lg font-bold text-lg hover:bg-slate-100 transition-all shadow-xl flex items-center justify-center"
            >
              Get Early Access
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-slate-900 border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white rounded-lg font-bold text-lg transition-all">
              How It Works
            </button>
          </div>
        </div>
      </header>

      {/* 2. Multi-Source Detection (Radar Effect) */}
      <section id="coverage" className="py-24 px-6 bg-slate-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Radar Graphic */}
          <div className="relative h-[500px] flex items-center justify-center bg-slate-900/50 rounded-3xl border border-slate-800 overflow-hidden">
             {/* Radar Rings */}
             <div className="absolute w-[600px] h-[600px] border border-indigo-500/10 rounded-full animate-[ping_4s_linear_infinite]"></div>
             <div className="absolute w-[400px] h-[400px] border border-indigo-500/20 rounded-full animate-[ping_3s_linear_infinite]"></div>
             <div className="absolute w-[200px] h-[200px] border border-indigo-500/30 rounded-full"></div>
             
             {/* Center */}
             <div className="relative z-10 w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(79,70,229,0.5)]">
               <Radar className="w-10 h-10 text-white animate-spin-slow" />
             </div>

             {/* Detected Jobs Popups */}
             <div className="absolute top-10 right-10 bg-slate-800 p-3 rounded-lg border border-slate-700 shadow-xl animate-bounce-slow">
                <div className="flex items-center space-x-2 mb-1">
                   <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                   <span className="text-xs font-bold text-slate-300">DETECTED: LINKEDIN POST</span>
                </div>
                <div className="text-sm font-bold text-white">Staff Engineer (Hiring Team)</div>
             </div>

             <div className="absolute bottom-20 left-10 bg-slate-800 p-3 rounded-lg border border-slate-700 shadow-xl animate-bounce-slow delay-700">
                <div className="flex items-center space-x-2 mb-1">
                   <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                   <span className="text-xs font-bold text-slate-300">DETECTED: COMPANY API</span>
                </div>
                <div className="text-sm font-bold text-white">VP of Engineering</div>
             </div>
          </div>

          <div>
             <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Every Job. Every Post. Every Platform.</h2>
             <p className="text-lg text-slate-400 mb-8 leading-relaxed">
               Most jobs never hit the job boards. Our system scans multiple sources simultaneously to detect opportunities the moment they go live.
             </p>

             <ul className="space-y-4">
               {[
                 { label: 'LinkedIn Hiring Posts', desc: 'We detect "I am hiring" posts from founders and recruiters.' },
                 { label: 'Company Career Pages', desc: 'Direct scanning of 50,000+ tech company portals.' },
                 { label: 'Job Aggregators', desc: 'Real-time feeds from Google Jobs, Naukri, and Indeed.' },
                 { label: 'Niche Tech Forums', desc: 'Monitoring YC Work at a Startup and specialized boards.' }
               ].map((item, i) => (
                 <li key={i} className="flex items-start bg-slate-900 p-4 rounded-lg border border-slate-800">
                   <CheckCircle className="w-5 h-5 text-indigo-500 mt-1 shrink-0" />
                   <div className="ml-4">
                     <div className="text-white font-bold">{item.label}</div>
                     <div className="text-slate-400 text-sm">{item.desc}</div>
                   </div>
                 </li>
               ))}
             </ul>
          </div>

        </div>
      </section>

      {/* 3. API & Internal Ops */}
      <section id="operations" className="py-24 px-6 bg-slate-900 border-y border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 max-w-3xl mx-auto">
             <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">API Linking & Secure Device Operations</h2>
             <p className="text-lg text-slate-400">
               We connect directly with job platforms using secure API methods and our internal device network to apply instantly on your behalf.
             </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
             {/* Card 1: API */}
             <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 hover:border-indigo-500/50 transition-colors">
                <div className="w-12 h-12 bg-indigo-900/30 rounded-xl flex items-center justify-center mb-6">
                   <Server className="w-6 h-6 text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Secure API Connections</h3>
                <p className="text-slate-400 mb-6 leading-relaxed">
                   Where available, we utilize official partner APIs to submit your application data instantly. This ensures 100% data accuracy and places your resume at the top of the recruiter's stack before manual applicants even see the post.
                </p>
                <div className="flex gap-2">
                   {['LinkedIn Easy Apply', 'Workday', 'Lever', 'Greenhouse'].map(tag => (
                      <span key={tag} className="px-2 py-1 bg-slate-900 border border-slate-700 rounded text-xs text-slate-300">{tag}</span>
                   ))}
                </div>
             </div>

             {/* Card 2: Device Ops */}
             <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 hover:border-indigo-500/50 transition-colors relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                   <div className="grid grid-cols-3 gap-2">
                      {[...Array(9)].map((_, i) => (
                         <div key={i} className="w-8 h-12 border border-white rounded"></div>
                      ))}
                   </div>
                </div>
                <div className="w-12 h-12 bg-green-900/30 rounded-xl flex items-center justify-center mb-6 relative z-10">
                   <Smartphone className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 relative z-10">Internal Device Network</h3>
                <p className="text-slate-400 mb-6 leading-relaxed relative z-10">
                   For platforms without APIs, our <strong>secure internal device cloud</strong> performs actions on your behalf. We allocate dedicated, isolated Android environments to your account to simulate natural human behavior and ensure account safety.
                </p>
                <div className="flex items-center space-x-2 text-green-400 text-sm font-bold relative z-10">
                   <Shield className="w-4 h-4" />
                   <span>Bank-Level Isolation Protocol</span>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 4. Trust & Security (No Install) */}
      <section className="py-24 px-6 bg-slate-950">
        <div className="max-w-4xl mx-auto bg-indigo-900/10 border border-indigo-500/20 rounded-2xl p-8 md:p-12 text-center">
           <Lock className="w-12 h-12 text-indigo-400 mx-auto mb-6" />
           <h2 className="text-3xl font-bold text-white mb-6">Nothing to Install. 100% Cloud Managed.</h2>
           <p className="text-lg text-slate-400 mb-8 leading-relaxed">
             JobPilot AI runs entirely on our secure cloud infrastructure. You do not need to download browser extensions or keep your computer on. We manage the search, application, and initial correspondence from your connected accounts (Gmail, LinkedIn) securely.
           </p>
           <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-indigo-300">
              <span className="flex items-center"><Check className="w-4 h-4 mr-2" /> SOC2 Compliant Ops</span>
              <span className="flex items-center"><Check className="w-4 h-4 mr-2" /> End-to-End Encryption</span>
              <span className="flex items-center"><Check className="w-4 h-4 mr-2" /> You Retain Full Control</span>
           </div>
        </div>
      </section>

      {/* 5. Human in the Loop */}
      <section id="human" className="py-24 px-6 bg-slate-900 border-y border-slate-800">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded bg-purple-500/10 text-purple-400 text-xs font-bold mb-4">
               <User className="w-3 h-3 mr-2" />
               Hybrid Intelligence
            </div>
            <h2 className="text-4xl font-bold text-white mb-6">AI Speed. Human Strategy.</h2>
            <p className="text-lg text-slate-400 mb-8">
              Algorithms are great at finding jobs, but humans are best at winning them. JobPilot AI includes expert human oversight at critical junctures.
            </p>

            <div className="space-y-6">
              {[
                { title: 'Human Analysts', desc: 'Our team reviews flagged applications to ensure role alignment.' },
                { title: 'Custom Answer Queue', desc: 'Collaborate with AI to draft perfect answers for behavioral questions.' },
                { title: 'Expert Mock Interviews', desc: 'Practice with industry veterans before your real loop (Optional Add-on).' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center shrink-0 border border-slate-700">
                    <CheckCircle className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg">{item.title}</h4>
                    <p className="text-slate-400 text-sm mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
             <div className="absolute inset-0 bg-purple-500/10 blur-[100px] rounded-full"></div>
             <div className="relative bg-slate-950 border border-slate-800 rounded-2xl p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-8 border-b border-slate-800 pb-4">
                   <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                         <User className="w-5 h-5 text-slate-400" />
                      </div>
                      <div>
                         <div className="text-white font-bold">Expert Reviewer</div>
                         <div className="text-xs text-green-400">Online Now</div>
                      </div>
                   </div>
                   <div className="px-3 py-1 bg-purple-900/30 text-purple-400 text-xs rounded font-bold">QUALITY CHECK</div>
                </div>
                
                <div className="space-y-4">
                   <div className="bg-slate-900 p-4 rounded-lg border border-slate-800">
                      <div className="text-xs text-slate-500 mb-2 uppercase font-bold">Flagged by AI</div>
                      <p className="text-slate-300 text-sm">"Describe a time you scaled a system."</p>
                   </div>
                   
                   <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
                         <Terminal className="w-4 h-4 text-white" />
                      </div>
                      <div className="bg-indigo-900/20 border border-indigo-500/30 p-3 rounded-tr-xl rounded-br-xl rounded-bl-xl text-sm text-indigo-200">
                         I've drafted a STAR method response emphasizing your Kubernetes experience. Please review.
                      </div>
                   </div>

                   <div className="flex justify-end">
                      <button className="bg-white text-slate-900 px-4 py-2 rounded text-sm font-bold hover:bg-slate-200 transition-colors">
                         Approve & Send
                      </button>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 6. Comparison Table */}
      <section className="py-24 px-6 bg-slate-950">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">Why Professionals Choose JobPilot</h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900">
                  <th className="p-6 border-b border-slate-800 text-slate-400 font-medium">Feature</th>
                  <th className="p-6 border-b border-slate-800 text-slate-400 font-medium w-1/3">Traditional Headhunters</th>
                  <th className="p-6 border-b border-indigo-900 bg-indigo-900/20 text-white font-bold w-1/3">JobPilot AI</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  ['Job Sourcing', 'Limited to their personal network', 'Scans 100% of the visible & hidden web'],
                  ['Application Speed', 'Days or Weeks', 'Instant (API) or Minutes (Device Ops)'],
                  ['Outreach Volume', 'Low (Manual)', 'High (Automated & Personalized)'],
                  ['Account Safety', 'N/A', 'Bank-Level Device Isolation'],
                  ['Transparency', 'Opaque Process', 'Real-time Dashboard & Logs'],
                  ['Cost Model', '15-20% Commission', 'Flat Monthly Membership'],
                ].map((row, i) => (
                  <tr key={i} className="border-b border-slate-800 hover:bg-slate-900/50 bg-slate-950">
                    <td className="p-6 text-slate-300 font-medium">{row[0]}</td>
                    <td className="p-6 text-slate-500">{row[1]}</td>
                    <td className="p-6 bg-indigo-900/5 text-white font-semibold border-l border-r border-indigo-900/20">
                      <div className="flex items-center">
                        <Check className="w-4 h-4 text-indigo-400 mr-2" />
                        {row[2]}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. CTA Section */}
      <section id="signup" className="py-24 px-6 bg-indigo-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-6">Apply for Early Access</h2>
          <p className="text-indigo-200 mb-10 text-lg max-w-2xl mx-auto">
            We are currently onboarding senior candidates (5+ years experience) to ensure the highest quality of service.
          </p>

          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-2xl max-w-2xl mx-auto text-left">
            <form onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                    <input type="text" placeholder="Jane Doe" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Work Email</label>
                    <input type="email" placeholder="jane@company.com" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900" />
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-bold text-slate-700 mb-2">Years of Experience</label>
                   <div className="relative">
                     <select 
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900 bg-white appearance-none"
                        value={exp}
                        onChange={(e) => setExp(e.target.value)}
                     >
                       <option value="5-8">5-8 Years (Senior)</option>
                       <option value="8-12">8-12 Years (Staff/Principal)</option>
                       <option value="12+">12+ Years (Executive)</option>
                     </select>
                     <ChevronRight className="w-5 h-5 text-slate-400 absolute right-4 top-3.5 rotate-90 pointer-events-none" />
                   </div>
                </div>

                <div>
                   <label className="block text-sm font-bold text-slate-700 mb-3">Target Roles</label>
                   <div className="flex flex-wrap gap-2">
                     {['Software Engineer', 'Data Scientist', 'Product Manager', 'DevOps / SRE', 'QA / SDET', 'Data Analyst'].map((r) => (
                       <button
                         key={r}
                         type="button"
                         onClick={() => toggleRole(r)}
                         className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
                           role.includes(r) 
                             ? 'bg-indigo-600 text-white border-indigo-600' 
                             : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-indigo-300'
                         }`}
                       >
                         {r}
                       </button>
                     ))}
                   </div>
                </div>

                <div className="pt-4">
                  <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-lg text-lg transition-all shadow-lg transform hover:-translate-y-1">
                    Request Access
                  </button>
                  <div className="flex items-center justify-center mt-4 text-xs text-slate-500 space-x-4">
                    <span className="flex items-center"><Lock className="w-3 h-3 mr-1" /> Data Encrypted</span>
                    <span>No installation required</span>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Plane className="w-6 h-6 text-indigo-500" />
            <span className="text-lg font-bold text-white">JobPilot AI</span>
          </div>
          <div className="text-slate-500 text-sm">
            © 2024 JobPilot AI. Built for the top 10% of talent.
          </div>
        </div>
      </footer>
    </div>
  );
};
