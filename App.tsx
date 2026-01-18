
import React, { useState, useEffect } from 'react';
import { POPULAR_SERVICES } from './constants';
import { ServiceCategory, HostingService, ChatMessage } from './types';
import { getDeploymentAdvice, getStackRecommendation } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'directory' | 'advisor' | 'wizard'>('directory');
  const [advice, setAdvice] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [query, setQuery] = useState<string>('');

  // Comparison State - Initialized from localStorage if available
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>(() => {
    const saved = localStorage.getItem('selectedForCompare');
    try {
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to parse stored comparison selections", e);
      return [];
    }
  });
  const [showCompareModal, setShowCompareModal] = useState(false);

  // Wizard State
  const [wizardStep, setWizardStep] = useState(1);
  const [selections, setSelections] = useState({
    frontend: '',
    backend: '',
    database: ''
  });
  const [recommendation, setRecommendation] = useState<string>('');

  // Persist selections to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('selectedForCompare', JSON.stringify(selectedForCompare));
  }, [selectedForCompare]);

  const handleAskAdvice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    const result = await getDeploymentAdvice(query);
    setAdvice(result || "No response generated.");
    setLoading(false);
  };

  const handleRunWizard = async () => {
    setLoading(true);
    const result = await getStackRecommendation(selections.frontend, selections.backend, selections.database);
    setRecommendation(result || "No recommendation found.");
    setLoading(false);
    setWizardStep(4);
  };

  const toggleCompare = (serviceName: string) => {
    setSelectedForCompare(prev => {
      if (prev.includes(serviceName)) {
        return prev.filter(name => name !== serviceName);
      }
      if (prev.length >= 3) return prev; // Limit to 3
      return [...prev, serviceName];
    });
  };

  const selectedServices = POPULAR_SERVICES.filter(s => selectedForCompare.includes(s.name));

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">F</div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            FreeHost Master
          </h1>
        </div>
        <nav className="hidden md:flex gap-6">
          {/* Directory Tooltip */}
          <div className="group relative">
            <button 
              onClick={() => setActiveTab('directory')}
              className={`text-sm font-medium transition-colors ${activeTab === 'directory' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Directory
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-2 bg-slate-900 text-white text-[10px] rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-[60] shadow-xl pointer-events-none border border-slate-800">
              Browse the best free-tier providers for frontend, backend, and databases.
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 rotate-45 border-t border-l border-slate-800" />
            </div>
          </div>

          {/* Advisor Tooltip */}
          <div className="group relative">
            <button 
              onClick={() => setActiveTab('advisor')}
              className={`text-sm font-medium transition-colors ${activeTab === 'advisor' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}
            >
              AI Advisor
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-2 bg-slate-900 text-white text-[10px] rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-[60] shadow-xl pointer-events-none border border-slate-800">
              Get a personalized step-by-step deployment guide using AI.
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 rotate-45 border-t border-l border-slate-800" />
            </div>
          </div>

          {/* Wizard Tooltip */}
          <div className="group relative">
            <button 
              onClick={() => setActiveTab('wizard')}
              className={`text-sm font-medium transition-colors ${activeTab === 'wizard' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Stack Wizard
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-2 bg-slate-900 text-white text-[10px] rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-[60] shadow-xl pointer-events-none border border-slate-800">
              Answer 3 questions to find the perfect free hosting stack.
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 rotate-45 border-t border-l border-slate-800" />
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full p-4 md:p-8">
        {activeTab === 'directory' && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-24">
            <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Free Hosting Directory</h2>
                <p className="text-slate-600">Explore the best free-tier providers for modern web applications.</p>
              </div>
              {selectedForCompare.length > 0 && (
                <div className="flex items-center gap-3 bg-white p-2 pl-4 pr-3 border border-indigo-100 rounded-full shadow-sm animate-in zoom-in duration-300">
                  <span className="text-xs font-bold text-slate-600">{selectedForCompare.length} selected</span>
                  <button 
                    onClick={() => setShowCompareModal(true)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-full transition-all"
                  >
                    Compare Now
                  </button>
                  <button 
                    onClick={() => setSelectedForCompare([])}
                    className="text-slate-400 hover:text-slate-600 p-1"
                    title="Clear selections"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                  </button>
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {POPULAR_SERVICES.map((service) => (
                <div 
                  key={service.name} 
                  className={`bg-white rounded-xl border transition-all duration-300 p-6 flex flex-col relative group ${
                    selectedForCompare.includes(service.name) ? 'border-indigo-600 ring-4 ring-indigo-50 shadow-md' : 'border-slate-200 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-semibold px-2 py-1 bg-indigo-50 text-indigo-700 rounded-full">
                      {service.category}
                    </span>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => toggleCompare(service.name)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          selectedForCompare.includes(service.name) 
                            ? 'bg-indigo-600 text-white' 
                            : 'bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-indigo-600'
                        }`}
                        title={selectedForCompare.includes(service.name) ? "Remove from comparison" : "Add to comparison"}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v4h4"/><path d="M17 14v-4h-4"/><rect width="18" height="18" x="3" y="3" rx="2"/></svg>
                      </button>
                      <a href={service.url} target="_blank" rel="noopener noreferrer" className="p-1.5 bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-indigo-600 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
                      </a>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                  <p className="text-sm text-slate-600 mb-4 flex-1">{service.description}</p>
                  
                  <div className="space-y-3 mb-4">
                    <div>
                      <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-1">Limits</h4>
                      <ul className="text-xs text-slate-600 list-disc list-inside">
                        {service.freeTierLimits.map(l => <li key={l}>{l}</li>)}
                      </ul>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-auto pt-4 border-t border-slate-100">
                    <div className="flex-1">
                      <span className="text-[10px] font-bold text-green-600 uppercase">Pros</span>
                      <div className="text-[11px] text-slate-500 leading-tight mt-1">{service.pros.join(', ')}</div>
                    </div>
                    <div className="flex-1">
                      <span className="text-[10px] font-bold text-red-600 uppercase">Cons</span>
                      <div className="text-[11px] text-slate-500 leading-tight mt-1">{service.cons.join(', ')}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'advisor' && (
          <section className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2">AI Deployment Advisor</h2>
              <p className="text-slate-600">Tell us about your project and we'll tell you how to host it for $0.</p>
            </div>

            <form onSubmit={handleAskAdvice} className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 mb-8">
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">What are you building?</label>
                <textarea 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Example: I have a Node.js Express backend with MongoDB and a React frontend. How do I host it for free?"
                  className="w-full h-32 px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none resize-none"
                />
              </div>
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? 'Consulting the AI...' : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M21 17v4"/><path d="M19 19h4"/></svg>
                    Get Free Hosting Guide
                  </>
                )}
              </button>
            </form>

            {advice && (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
                <div className="prose prose-slate max-w-none">
                   <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-2 mb-4">Recommended Strategy</h3>
                   <div className="whitespace-pre-wrap text-slate-700 leading-relaxed text-sm md:text-base">
                      {advice}
                   </div>
                </div>
              </div>
            )}
          </section>
        )}

        {activeTab === 'wizard' && (
          <section className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Stack Wizard</h2>
              <p className="text-slate-600">3 simple steps to find your perfect free hosting stack.</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-lg">
              <div className="flex items-center justify-between mb-8">
                {[1, 2, 3, 4].map((s) => (
                  <div key={s} className="flex flex-col items-center flex-1 relative">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold z-10 ${wizardStep >= s ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                      {s === 4 ? '✓' : s}
                    </div>
                    {s < 4 && <div className={`absolute top-4 left-1/2 w-full h-[2px] ${wizardStep > s ? 'bg-indigo-600' : 'bg-slate-100'}`} />}
                  </div>
                ))}
              </div>

              {wizardStep === 1 && (
                <div className="animate-in fade-in duration-300">
                  <h3 className="text-lg font-bold mb-4">Step 1: Frontend Technology</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {['React', 'Next.js', 'Vue', 'HTML/CSS'].map(tech => (
                      <button 
                        key={tech} 
                        onClick={() => { setSelections({...selections, frontend: tech}); setWizardStep(2); }}
                        className="p-4 border border-slate-200 rounded-xl hover:bg-indigo-50 hover:border-indigo-200 transition-all text-left font-medium"
                      >
                        {tech}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {wizardStep === 2 && (
                <div className="animate-in fade-in duration-300">
                  <h3 className="text-lg font-bold mb-4">Step 2: Backend Runtime</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {['Node.js (Express)', 'Python (Flask)', 'Python (FastAPI)', 'Go', 'No Backend'].map(tech => (
                      <button 
                        key={tech} 
                        onClick={() => { setSelections({...selections, backend: tech}); setWizardStep(3); }}
                        className="p-4 border border-slate-200 rounded-xl hover:bg-indigo-50 hover:border-indigo-200 transition-all text-left font-medium"
                      >
                        {tech}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => setWizardStep(1)} className="mt-6 text-sm text-slate-400 hover:text-slate-600">← Go Back</button>
                </div>
              )}

              {wizardStep === 3 && (
                <div className="animate-in fade-in duration-300">
                  <h3 className="text-lg font-bold mb-4">Step 3: Database Type</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {['PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'None'].map(tech => (
                      <button 
                        key={tech} 
                        onClick={() => { setSelections({...selections, database: tech}); handleRunWizard(); }}
                        className="p-4 border border-slate-200 rounded-xl hover:bg-indigo-50 hover:border-indigo-200 transition-all text-left font-medium"
                      >
                        {tech}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => setWizardStep(2)} className="mt-6 text-sm text-slate-400 hover:text-slate-600">← Go Back</button>
                </div>
              )}

              {wizardStep === 4 && (
                <div className="animate-in fade-in duration-500">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                    </div>
                    <h3 className="text-xl font-bold">Your Custom Stack</h3>
                  </div>
                  
                  {loading ? (
                    <div className="flex flex-col items-center py-10">
                      <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4" />
                      <p className="text-slate-500 animate-pulse">Calculating best free combination...</p>
                    </div>
                  ) : (
                    <div className="prose prose-slate">
                      <div className="whitespace-pre-wrap text-slate-700 bg-slate-50 p-6 rounded-xl border border-slate-100 mb-6 text-sm leading-relaxed">
                        {recommendation}
                      </div>
                      <button 
                        onClick={() => { setWizardStep(1); setRecommendation(''); }}
                        className="text-indigo-600 font-bold text-sm hover:underline"
                      >
                        Start Over
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      {/* Comparison Modal Overlay */}
      {showCompareModal && (
        <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in duration-300">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h2 className="text-2xl font-bold text-slate-900">Service Comparison</h2>
              <button 
                onClick={() => setShowCompareModal(false)}
                className="p-2 hover:bg-slate-200 rounded-full transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>
            
            <div className="flex-1 overflow-auto p-6">
              <div className="grid grid-cols-[150px_repeat(auto-fit,minmax(200px,1fr))] gap-4">
                {/* Column Headers (Service Names) */}
                <div className="sticky top-0 bg-white z-10 flex items-end pb-4 font-bold text-slate-400 uppercase text-[10px] tracking-widest">Attribute</div>
                {selectedServices.map(service => (
                  <div key={service.name} className="sticky top-0 bg-white z-10 text-center pb-4">
                    <h3 className="text-lg font-bold text-indigo-600">{service.name}</h3>
                    <span className="text-[10px] font-semibold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{service.category}</span>
                  </div>
                ))}

                {/* Description Row */}
                <div className="py-4 font-semibold text-slate-700 text-sm border-t border-slate-100">Overview</div>
                {selectedServices.map(service => (
                  <div key={`desc-${service.name}`} className="py-4 text-xs text-slate-600 border-t border-slate-100">{service.description}</div>
                ))}

                {/* Limits Row */}
                <div className="py-4 font-semibold text-slate-700 text-sm border-t border-slate-100">Free Limits</div>
                {selectedServices.map(service => (
                  <div key={`limits-${service.name}`} className="py-4 border-t border-slate-100">
                    <ul className="list-disc list-inside text-[11px] text-slate-600 space-y-1">
                      {service.freeTierLimits.map((l, i) => <li key={i}>{l}</li>)}
                    </ul>
                  </div>
                ))}

                {/* Pros Row */}
                <div className="py-4 font-semibold text-slate-700 text-sm border-t border-slate-100">Pros</div>
                {selectedServices.map(service => (
                  <div key={`pros-${service.name}`} className="py-4 border-t border-slate-100">
                    <div className="flex flex-wrap gap-1">
                      {service.pros.map((p, i) => (
                        <span key={i} className="text-[10px] px-1.5 py-0.5 bg-green-50 text-green-700 rounded border border-green-100">{p}</span>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Cons Row */}
                <div className="py-4 font-semibold text-slate-700 text-sm border-t border-slate-100">Cons</div>
                {selectedServices.map(service => (
                  <div key={`cons-${service.name}`} className="py-4 border-t border-slate-100">
                    <div className="flex flex-wrap gap-1">
                      {service.cons.map((c, i) => (
                        <span key={i} className="text-[10px] px-1.5 py-0.5 bg-red-50 text-red-700 rounded border border-red-100">{c}</span>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Link Row */}
                <div className="py-4 font-semibold text-slate-700 text-sm border-t border-slate-100">Action</div>
                {selectedServices.map(service => (
                  <div key={`link-${service.name}`} className="py-4 border-t border-slate-100">
                    <a 
                      href={service.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="block w-full text-center py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800 transition-colors"
                    >
                      Visit Site
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer / Mobile Nav */}
      <footer className="bg-white border-t border-slate-200 p-6 md:p-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-slate-400 text-sm">
            © {new Date().getFullYear()} FreeHost Master. Build big, pay nothing.
          </div>
          <div className="flex gap-4">
            <a href="https://github.com/render-examples" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-indigo-600 text-sm">Render Docs</a>
            <a href="https://docs.github.com/en/pages" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-indigo-600 text-sm">GitHub Pages</a>
            <a href="https://supabase.com/docs" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-indigo-600 text-sm">Supabase</a>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-3 z-50">
        <button onClick={() => setActiveTab('directory')} className={`flex flex-col items-center gap-1 ${activeTab === 'directory' ? 'text-indigo-600' : 'text-slate-400'}`}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
          <span className="text-[10px] font-bold">Directory</span>
        </button>
        <button onClick={() => setActiveTab('advisor')} className={`flex flex-col items-center gap-1 ${activeTab === 'advisor' ? 'text-indigo-600' : 'text-slate-400'}`}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
          <span className="text-[10px] font-bold">AI Advice</span>
        </button>
        <button onClick={() => setActiveTab('wizard')} className={`flex flex-col items-center gap-1 ${activeTab === 'wizard' ? 'text-indigo-600' : 'text-slate-400'}`}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" x2="12" y1="22.08" y2="12"/></svg>
          <span className="text-[10px] font-bold">Wizard</span>
        </button>
      </div>
    </div>
  );
};

export default App;
