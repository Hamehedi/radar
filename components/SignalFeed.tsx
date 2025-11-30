import React from 'react';
import { mockSignals } from '../services/mockData';
import { Target, Clock, AlertTriangle, Zap, BarChart2, Cpu, Share2 } from 'lucide-react';
import { Language } from '../types';
import { t } from '../services/localization';

interface SignalFeedProps {
    lang: Language;
    onOpenTrade: () => void;
    onOpenShare?: () => void;
}

export const SignalFeed: React.FC<SignalFeedProps> = ({ lang, onOpenTrade, onOpenShare }) => {
  return (
    <div className="p-8 h-full overflow-y-auto animate-fade-in pb-24 md:pb-8">
       <div className="mb-10 flex justify-between items-end border-b border-white/5 pb-6">
          <div id="signal-feed-preview">
            <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">AI Signal Engine</h2>
            <p className="text-[#94a3b8] max-w-xl">Real-time algorithmic detection. Strategies evolve automatically based on market volatility and backtest performance.</p>
          </div>
          <div className="flex gap-3">
            <button className="px-5 py-2.5 bg-[#ff6633] text-white text-sm font-bold rounded-lg hover:bg-[#ff855c] transition-all shadow-[0_0_20px_rgba(255,102,51,0.3)] hover:shadow-[0_0_30px_rgba(255,102,51,0.5)] flex items-center gap-2">
                <Zap size={16} /> Run Live Scan
            </button>
          </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {mockSignals.map((signal) => (
           <div key={signal.id} className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
              {/* Header */}
              <div className="p-6 border-b border-white/5 relative bg-gradient-to-r from-white/[0.03] to-transparent">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#050b14] border border-white/10 flex items-center justify-center font-bold text-lg text-white shadow-inner">
                            {signal.symbol.substring(0, 1)}
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-white tracking-tight leading-none">{signal.symbol}</h3>
                            <div className="flex items-center gap-1 text-xs text-[#64748b] mt-1">
                                <Clock size={10} /> {signal.timestamp}
                            </div>
                        </div>
                    </div>
                    <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border shadow-lg ${
                        signal.type === 'bullish' ? 'bg-emerald-500 text-white border-emerald-400 shadow-emerald-900/40' : 
                        signal.type === 'bearish' ? 'bg-rose-500 text-white border-rose-400 shadow-rose-900/40' : 
                        'bg-yellow-500 text-white border-yellow-400 shadow-yellow-900/40'
                    }`}>{signal.type}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs font-medium text-slate-300">
                      <div className="flex items-center gap-2">
                        <BarChart2 size={14} className="text-[#ff6633]" />
                        {signal.strategy}
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-[#ff6633] bg-[#ff6633]/10 px-1.5 py-0.5 rounded border border-[#ff6633]/20">
                          <Cpu size={10} /> {signal.algoVersion}
                      </div>
                  </div>
              </div>

              {/* Data Grid */}
              <div className="p-6 space-y-5">
                <div className="grid grid-cols-3 gap-3">
                   <div className="bg-[#050b14] p-3 rounded-lg border border-white/5 text-center">
                      <div className="text-[10px] text-[#64748b] uppercase font-bold mb-1">Entry</div>
                      <div className="text-sm font-mono text-white font-bold">{signal.entry}</div>
                   </div>
                   <div className="bg-[#050b14] p-3 rounded-lg border border-white/5 text-center">
                      <div className="text-[10px] text-[#64748b] uppercase font-bold mb-1">Stop</div>
                      <div className="text-sm font-mono text-rose-400 font-bold">{signal.stop > 0 ? signal.stop : '-'}</div>
                   </div>
                   <div className="bg-[#050b14] p-3 rounded-lg border border-white/5 text-center">
                      <div className="text-[10px] text-[#64748b] uppercase font-bold mb-1">Target</div>
                      <div className="text-sm font-mono text-emerald-400 font-bold">{signal.tp > 0 ? signal.tp : '-'}</div>
                   </div>
                </div>

                <div className="p-3 bg-[#ff6633]/5 border border-[#ff6633]/20 rounded-lg text-xs text-slate-300 italic leading-relaxed">
                    <span className="text-[#ff6633] font-bold not-italic mr-1">AI Note:</span>
                    "{signal.notes}"
                </div>

                {/* Footer Confidence */}
                <div className="pt-2 flex justify-between items-center">
                   <span className="text-xs text-[#64748b] font-bold uppercase tracking-wider">Confidence</span>
                   <div className="flex items-center gap-3">
                      <div className="w-24 h-2 bg-[#050b14] rounded-full overflow-hidden border border-white/5">
                        <div className={`h-full rounded-full ${signal.confidence > 0.8 ? 'bg-[#ff6633]' : 'bg-yellow-500'}`} style={{ width: `${signal.confidence * 100}%` }}></div>
                      </div>
                      <span className="text-sm font-bold text-white font-mono">{(signal.confidence * 100).toFixed(0)}%</span>
                   </div>
                </div>

                <div className="grid grid-cols-4 gap-2">
                    <button onClick={onOpenTrade} className="col-span-3 py-3 bg-[#1f2937] hover:bg-[#ff6633] text-white font-bold rounded-xl transition-colors shadow-lg text-sm flex items-center justify-center gap-2 group border border-white/5">
                        Execute Trade <Zap size={14} className="group-hover:text-yellow-300" />
                    </button>
                    <button onClick={onOpenShare} className="col-span-1 py-3 bg-[#0a1019] hover:bg-[#1f2937] text-[#94a3b8] hover:text-white rounded-xl transition-colors border border-white/5 flex items-center justify-center">
                        <Share2 size={18} />
                    </button>
                </div>
              </div>
           </div>
         ))}
       </div>
    </div>
  );
};
