
import React from 'react';
import { Itinerary, TravelDay, TravelActivity } from '../types';

interface ItineraryDisplayProps {
  itinerary: Itinerary;
}

const ItineraryDisplay: React.FC<ItineraryDisplayProps> = ({ itinerary }) => {
  const formatCost = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: currency }).format(amount);
  };

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">
          {itinerary.destination} Journey
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          {itinerary.overview}
        </p>
        <div className="inline-flex items-center gap-4 bg-indigo-50 px-6 py-2 rounded-full border border-indigo-100">
          <span className="text-sm font-bold text-indigo-600">Total Budget:</span>
          <span className="text-lg font-black text-indigo-700">
            {formatCost(itinerary.budgetSummary.grandTotal, itinerary.budgetSummary.currency)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {itinerary.days.map((day) => (
          <div key={day.day} className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold italic tracking-tighter">DAY {day.day}</h3>
                  <p className="text-indigo-100 text-sm font-medium">{day.theme}</p>
                </div>
                <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase backdrop-blur-sm">
                  Plan Active
                </div>
              </div>
            </div>
            
            <div className="p-6 space-y-8">
              {day.activities.map((activity, idx) => (
                <div key={idx} className="relative pl-8 border-l-2 border-slate-100 last:border-0 pb-8 last:pb-0">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-indigo-500 ring-4 ring-white shadow-sm" />
                  
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-black bg-indigo-600 text-white px-2 py-0.5 rounded uppercase tracking-widest">{activity.time}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">📍 {activity.location}</span>
                      </div>
                      <h4 className="text-xl font-black text-slate-900 leading-tight">{activity.activity}</h4>
                    </div>
                    <div className="text-right">
                      <div className="inline-block px-3 py-1 bg-green-50 rounded-lg border border-green-100">
                        <p className="text-xs font-bold text-green-600">
                          {activity.cost.amount === 0 ? 'FREE' : formatCost(activity.cost.amount, activity.cost.currency)}
                        </p>
                        {activity.cost.isEstimate && <p className="text-[8px] text-green-400 font-bold uppercase">Estimated</p>}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {activity.description}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-xl shrink-0">
                       {activity.transport.mode === 'Metro' && '🚇'}
                       {activity.transport.mode === 'Bus' && '🚌'}
                       {activity.transport.mode === 'Taxi' && '🚕'}
                       {activity.transport.mode === 'Walking' && '🚶'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Next Transport: {activity.transport.mode}</p>
                      <p className="text-sm text-slate-800 font-bold truncate">
                        {activity.transport.duration} — <span className="font-medium text-slate-500">{activity.transport.note}</span>
                      </p>
                    </div>
                    <div className="text-right shrink-0 border-l border-slate-200 pl-4 ml-4 hidden sm:block">
                      <p className="text-[10px] font-black text-slate-400 uppercase mb-0.5">Fare</p>
                      <p className="text-sm font-black text-slate-900">
                        {activity.transport.cost === 0 ? 'FREE' : formatCost(activity.transport.cost, activity.cost.currency)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Budget Summary Card */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -ml-32 -mb-32" />
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-2">
            <h3 className="text-3xl font-black tracking-tight">Budget Master Analysis</h3>
            <p className="text-slate-400 max-w-md">Our multi-agent system cross-referenced official transport sites and attraction fees for these estimates.</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-indigo-400 uppercase tracking-widest mb-1">Estimated Grand Total</p>
            <p className="text-5xl md:text-6xl font-black text-white">
              {formatCost(itinerary.budgetSummary.grandTotal, itinerary.budgetSummary.currency)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/10 relative z-10">
          {[
            { label: 'Transport Fares', amount: itinerary.budgetSummary.totalTransport, icon: '🎫' },
            { label: 'Activity Fees', amount: itinerary.budgetSummary.totalActivities, icon: '🎨' },
            { label: 'Food Estimate', amount: itinerary.budgetSummary.estimatedFood, icon: '🍱' }
          ].map((item, i) => (
            <div key={i} className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
              <div className="text-2xl mb-2">{item.icon}</div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
              <p className="text-xl font-black">{formatCost(item.amount, itinerary.budgetSummary.currency)}</p>
            </div>
          ))}
        </div>
      </div>

      {itinerary.sources.length > 0 && (
        <div className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Verification Sources</h4>
          <div className="flex flex-wrap gap-3">
            {itinerary.sources.map((source, i) => (
              <a 
                key={i} 
                href={source.uri} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-indigo-50 rounded-xl text-xs font-bold text-slate-600 hover:text-indigo-600 border border-slate-200 hover:border-indigo-200 transition-all hover:-translate-y-1 shadow-sm"
              >
                <span>🌐 {source.title}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ItineraryDisplay;
