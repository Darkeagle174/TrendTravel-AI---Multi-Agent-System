
import React, { useState } from 'react';
import { generateItinerary } from './services/geminiService';
import { Itinerary, AgentState } from './types';
import AgentStatus from './components/AgentStatus';
import ItineraryDisplay from './components/ItineraryDisplay';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [agentState, setAgentState] = useState<AgentState>('idle');
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);
    setItinerary(null);
    
    // Multi-agent Simulation Orchestration for UX
    setAgentState('searching');

    try {
      // Step-by-step agent animation for engagement
      await new Promise(r => setTimeout(r, 1000));
      setAgentState('localizing');
      await new Promise(r => setTimeout(r, 1000));
      setAgentState('optimizing');
      await new Promise(r => setTimeout(r, 1000));
      setAgentState('budgeting');
      await new Promise(r => setTimeout(r, 1000));
      setAgentState('compiling');
      
      const result = await generateItinerary(prompt);
      setItinerary(result);
      setAgentState('idle');
    } catch (err) {
      setError('The agents encountered an issue researching your trip. Please check your network and try again.');
      setAgentState('error');
    } finally {
      setLoading(false);
    }
  };

  const setExample = (text: string) => {
    setPrompt(text);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-32 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <nav className="bg-white/90 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 rounded-xl flex items-center justify-center text-white text-xl font-black shadow-lg shadow-indigo-200">
              T
            </div>
            <h1 className="text-xl font-black tracking-tight text-slate-900">
              TrendTravel<span className="text-indigo-600">AI</span>
            </h1>
          </div>
          <div className="hidden md:flex gap-6 text-[10px] font-black uppercase tracking-widest text-slate-500">
            <span className="hover:text-indigo-600 cursor-pointer transition-colors">6-Agent Engine</span>
            <span className="hover:text-indigo-600 cursor-pointer transition-colors">Pricing Verifier</span>
            <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full">Pro Mode</span>
          </div>
        </div>
      </nav>

      {/* Hero Prompt Section */}
      <div className="bg-white border-b border-slate-200 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-slate-50/50 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 py-20 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] mb-8 border border-indigo-100 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Full Budget & Official Pricing Intelligence
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter leading-[1.1]">
            Plan like a <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 italic">local.</span><br/>Budget like a pro.
          </h2>
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            Our multi-agent system uses <span className="text-slate-900 font-bold">TrendScout</span> for viral spots and <span className="text-slate-900 font-bold">BudgetMaster</span> to verify every single fare.
          </p>

          <form onSubmit={handleSearch} className="max-w-3xl mx-auto space-y-6">
            <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl shadow-indigo-100 border border-slate-100 ring-1 ring-slate-200 focus-within:ring-4 focus-within:ring-indigo-500/10 transition-all duration-500">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., I'm arriving in Tokyo on Oct 12th morning and leaving Oct 15th afternoon. I want to visit trending cafes in Harajuku, TeamLab Planets, and Shibuya Sky. Give me metro routes and total costs."
                className="w-full px-8 py-6 rounded-[2rem] text-white placeholder:text-slate-400 focus:outline-none transition-all border-none resize-none min-h-[180px] text-xl leading-relaxed"
                disabled={loading}
              />
              <div className="flex items-center justify-end p-4">
                <button
                  type="submit"
                  disabled={loading || !prompt.trim()}
                  className={`w-full md:w-auto px-14 py-5 rounded-2xl font-black text-white shadow-2xl transition-all transform active:scale-95 flex items-center justify-center gap-4 text-lg ${
                    loading ? 'bg-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:scale-[1.02] hover:shadow-indigo-200'
                  }`}
                >
                  {loading ? (
                    <>
                      <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                      Agents Working...
                    </>
                  ) : (
                    <>⚡ Build Full Plan</>
                  )}
                </button>
              </div>
            </div>
            
            {/* Quick Examples */}
            {!loading && !itinerary && (
              <div className="flex flex-wrap justify-center gap-3 pt-6">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2 mt-3">Verified Templates:</span>
                {[
                  "3-day Paris trip arriving Friday 10am. Visit Louvre, Eiffel, and viral bakeries using Metro.",
                  "Arriving in Seoul Monday, staying 5 days. Focus on Hongdae trends and Myeongdong food costs.",
                  "Budget weekend in London. See Big Ben, Camden, and Sky Garden using the Oyster/Contactless cap."
                ].map((ex, i) => (
                  <button 
                    key={i} 
                    type="button"
                    onClick={() => setExample(ex)}
                    className="text-xs font-bold px-5 py-3 bg-white border border-slate-200 rounded-2xl text-slate-600 hover:border-indigo-400 hover:text-indigo-600 transition-all text-left max-w-sm shadow-sm hover:shadow-md"
                  >
                    {ex}
                  </button>
                ))}
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Results Content */}
      <main className="max-w-6xl mx-auto px-4 pt-16">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 p-8 rounded-[2rem] mb-12 flex items-start gap-5 animate-in fade-in zoom-in-95">
            <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-2xl">⚠️</div>
            <div>
              <p className="font-black text-xl mb-1">Planning Interrupted</p>
              <p className="font-medium text-red-500/80">{error}</p>
            </div>
          </div>
        )}

        {loading && <AgentStatus state={agentState} />}

        {itinerary && <ItineraryDisplay itinerary={itinerary} />}
      </main>

      {/* Persistent Sticky CTA */}
      {itinerary && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 flex gap-4 z-50">
          <button 
            onClick={() => window.print()}
            className="bg-white/80 backdrop-blur-xl text-slate-900 border border-slate-200 shadow-2xl px-8 py-4 rounded-2xl font-black flex items-center gap-3 hover:bg-slate-50 transition-all hover:-translate-y-2 border-b-4 border-slate-300 active:border-b-0"
          >
            <span>🖨️</span> Save PDF
          </button>
          <button 
             onClick={() => {
                setPrompt('');
                setItinerary(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
             }}
            className="bg-indigo-600 text-white shadow-2xl px-10 py-4 rounded-2xl font-black flex items-center gap-3 hover:bg-indigo-700 transition-all hover:-translate-y-2 border-b-4 border-indigo-800 active:border-b-0"
          >
            <span>✨</span> New Itinerary
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
