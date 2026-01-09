
import React from 'react';
import { AgentState } from '../types';

interface AgentStatusProps {
  state: AgentState;
}

const AgentStatus: React.FC<AgentStatusProps> = ({ state }) => {
  if (state === 'idle') return null;

  const agents = [
    { id: 'searching', name: 'TrendScout', icon: '🔍', label: 'Scouting Instagram & Web Trends...' },
    { id: 'localizing', name: 'LocalScout', icon: '🗺️', label: 'Detailing Local Spots & Hidden Gems...' },
    { id: 'optimizing', name: 'TransitPro', icon: '🚇', label: 'Optimizing Routes & Transport Timing...' },
    { id: 'budgeting', name: 'BudgetMaster', icon: '💰', label: 'Calculating Official Costs & Fares...' },
    { id: 'compiling', name: 'LeadPlanner', icon: '📅', label: 'Finalizing Your Dream Itinerary...' },
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Multi-Agent Workflow</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent) => {
          const isActive = state === agent.id;
          const isDone = agents.findIndex(a => a.id === state) > agents.findIndex(a => a.id === agent.id);
          
          return (
            <div key={agent.id} className={`flex items-center gap-4 transition-all duration-300 ${isActive || isDone ? 'opacity-100 scale-100' : 'opacity-40 scale-95'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-sm transition-colors ${isActive ? 'bg-indigo-100 ring-2 ring-indigo-500 ring-offset-2 animate-pulse' : isDone ? 'bg-green-100' : 'bg-slate-100'}`}>
                {isDone ? '✅' : agent.icon}
              </div>
              <div className="overflow-hidden">
                <p className={`font-bold truncate ${isActive ? 'text-indigo-600' : isDone ? 'text-green-600' : 'text-slate-600'}`}>{agent.name}</p>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tight truncate">{agent.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AgentStatus;
