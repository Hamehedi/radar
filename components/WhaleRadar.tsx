import React from 'react';
import { mockWhaleTrades } from '../services/mockData';
import { Radar, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import { t } from '../services/localization';
import { Language } from '../types';

interface WhaleRadarProps {
    lang?: Language;
}

export const WhaleRadar: React.FC<WhaleRadarProps> = ({ lang = 'EN' }) => {
    return (
        <div className="glass-card rounded-2xl overflow-hidden h-full flex flex-col">
            <div className="p-4 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-indigo-900/20 to-transparent">
                <div className="flex items-center gap-2">
                    <div className="relative">
                         <Radar size={20} className="text-indigo-400 animate-pulse" />
                         <div className="absolute inset-0 bg-indigo-500 blur-lg opacity-20 animate-pulse"></div>
                    </div>
                    <div>
                        <h3 className="font-bold text-white text-sm">Whale Radar</h3>
                        <p className="text-[10px] text-indigo-300">Institutional Flow Tracker</p>
                    </div>
                </div>
                <div className="px-2 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded text-[10px] text-indigo-400 font-mono">
                    LIVE
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-2 scrollbar-hide">
                {mockWhaleTrades.map((trade) => (
                    <div key={trade.id} className="p-3 rounded-lg bg-[#0a1019] border border-white/5 hover:border-white/10 flex justify-between items-center group relative overflow-hidden">
                        {/* Status Bar */}
                        <div className={`absolute left-0 top-0 bottom-0 w-1 ${trade.type === 'Buy' ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                        
                        <div className="flex items-center gap-3 pl-2">
                            <div className={`w-8 h-8 rounded bg-white/5 flex items-center justify-center font-bold text-xs ${trade.type === 'Buy' ? 'text-emerald-400' : 'text-rose-400'}`}>
                                {trade.symbol.substring(0, 2)}
                            </div>
                            <div>
                                <div className="font-bold text-white text-xs">{trade.symbol}</div>
                                <div className="text-[10px] text-[#64748b] flex items-center gap-1">
                                    {trade.time} • <span className={trade.type === 'Buy' ? 'text-emerald-500' : 'text-rose-500'}>{trade.type}</span>
                                </div>
                            </div>
                        </div>

                        <div className="text-right z-10">
                            <div className="text-xs font-mono font-bold text-white">৳{trade.value}M</div>
                            <div className="text-[10px] text-[#94a3b8]">{trade.quantity.toLocaleString()} Qty</div>
                        </div>
                        
                        {/* Background flash effect */}
                        <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity ${trade.type === 'Buy' ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                    </div>
                ))}
            </div>
            
            <div className="p-2 border-t border-white/5 bg-black/20 text-center">
                 <button className="text-[10px] text-[#64748b] hover:text-white uppercase tracking-wider font-bold flex items-center justify-center gap-1 w-full">
                    <Activity size={10} /> View Full Block Market
                 </button>
            </div>
        </div>
    );
};