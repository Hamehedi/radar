
import React, { useEffect } from 'react';
import { ChartWidget } from './ChartWidget';
import { WhaleWatchTable } from './WhaleWatchTable';
import { wsService } from '../services/websocket';
import { UserMode, ViewState, Language, DashboardLayout } from '../types';
import { Treemap } from './Treemap';
import { OrderBook } from './OrderBook';
import { NewsFeed } from './NewsFeed';
import { mockGainers, mockIndices, mockFactors } from '../services/mockData';
import { TrendingUp, TrendingDown, Activity, Zap } from 'lucide-react';

interface DashboardProps {
  lang: Language;
  onOpenTrade: () => void;
  userMode: UserMode;
  currentView: ViewState;
  layout: DashboardLayout;
}

export const MarketDashboard: React.FC<DashboardProps> = ({ lang, onOpenTrade, userMode, currentView, layout }) => {
  
  useEffect(() => {
    const unsub = wsService.subscribe((data) => {
       if (data.type === 'dse_snapshot') {
          // Process real data here
       }
    });
    return unsub;
  }, []);

  // HOME / OVERVIEW LAYOUT
  if (currentView === 'dashboard') {
    return (
      <div className="h-full bg-[#050b14] p-4 md:p-6 overflow-y-auto pb-24 md:pb-6">
         {/* Welcome / Header */}
         <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-1">Morning Briefing</h2>
            <p className="text-[#94a3b8]">Dhaka Stock Exchange • <span className="text-emerald-500">Market Open</span></p>
         </div>

         {/* Indices Cards - ID added for Onboarding - Controlled by layout.showTicker */}
         {layout.showTicker && (
           <div id="ticker-tape" className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {mockIndices.map((idx) => (
                 <div key={idx.name} className="bg-[#1f2937] p-4 rounded-xl border border-[#374151] relative overflow-hidden group">
                    <div className={`absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity ${idx.status === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
                       {idx.status === 'up' ? <TrendingUp size={40} /> : <TrendingDown size={40} />}
                    </div>
                    <div className="text-[#94a3b8] text-xs font-bold uppercase tracking-wider mb-2">{idx.name}</div>
                    <div className="text-2xl font-mono font-bold text-white mb-1">{idx.value}</div>
                    <div className={`text-sm font-bold flex items-center gap-1 ${idx.status === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
                       {idx.change} ({idx.percent})
                    </div>
                 </div>
              ))}
           </div>
         )}

         {/* Main Content Grid */}
         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: News & Top Gainers */}
            <div className="lg:col-span-8 flex flex-col gap-6">
               {layout.showNews && (
                 <div className="bg-[#1f2937] rounded-xl border border-[#374151] p-5 h-[300px] flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                       <h3 className="font-bold text-white flex items-center gap-2"><Activity size={18} className="text-[#ff6633]" /> Live Market News</h3>
                       <button className="text-xs text-[#94a3b8] hover:text-white">View All</button>
                    </div>
                    <NewsFeed />
                 </div>
               )}

               {layout.showGainers && (
                 <div className="bg-[#1f2937] rounded-xl border border-[#374151] p-5">
                     <h3 className="font-bold text-white mb-4 flex items-center gap-2"><Zap size={18} className="text-yellow-400" /> Top Gainers</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {mockGainers.map(g => (
                           <div key={g.symbol} className="flex justify-between items-center p-3 bg-[#0a1a2f] rounded-lg border border-[#374151]">
                              <div>
                                 <div className="font-bold text-white text-sm">{g.symbol}</div>
                                 <div className="text-xs text-[#64748b]">Vol: {g.volume}</div>
                              </div>
                              <div className="text-right">
                                 <div className="font-mono font-bold text-emerald-500">+{g.changePercent}%</div>
                                 <div className="text-xs text-[#94a3b8]">৳ {g.price}</div>
                              </div>
                           </div>
                        ))}
                     </div>
                 </div>
               )}
            </div>

            {/* Right: Sector Map & Sentiment */}
            <div className="lg:col-span-4 flex flex-col gap-6">
               {layout.showSectorMap && (
                 <div className="bg-[#1f2937] rounded-xl border border-[#374151] p-1 h-[300px]">
                     <Treemap />
                 </div>
               )}
               
               {layout.showFactors && (
                 <div className="bg-[#1f2937] rounded-xl border border-[#374151] p-5">
                    <h3 className="font-bold text-white mb-4">Factor Analysis</h3>
                    <div className="space-y-3">
                       {mockFactors.map(f => (
                          <div key={f.name} className="flex justify-between items-center">
                             <span className="text-sm text-[#94a3b8]">{f.name}</span>
                             <div className="flex items-center gap-2">
                                <div className="w-24 h-1.5 bg-[#0a1a2f] rounded-full overflow-hidden">
                                   <div className={`h-full rounded-full ${f.trend === 'up' ? 'bg-emerald-500' : f.trend === 'down' ? 'bg-rose-500' : 'bg-blue-500'}`} style={{ width: `${f.score}%` }}></div>
                                </div>
                                <span className="text-xs font-mono font-bold text-white w-6 text-right">{f.score}</span>
                             </div>
                          </div>
                       ))}
                    </div>
                 </div>
               )}
            </div>
         </div>
      </div>
    );
  }

  // MARKETS / TERMINAL LAYOUT (Project Glass House) - Kept standard for Pro view
  return (
    <div className="h-full bg-black text-zinc-300 font-sans selection:bg-[#00C805] selection:text-black flex flex-col">
      {/* Top Bar - Minimalist Terminal Style */}
      <div className="h-8 border-b border-zinc-800 bg-zinc-950 flex items-center px-4 justify-between shrink-0">
         <div className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-wider">
            <span className="text-zinc-500">System: <span className="text-[#00C805]">ONLINE</span></span>
            <span className="text-zinc-500">Latency: <span className="text-zinc-300">24ms</span></span>
            <span className="text-zinc-500">DSE Status: <span className="text-[#00C805]">OPEN</span></span>
         </div>
         <div className="text-[10px] font-mono text-zinc-600">
            PROJECT GLASS HOUSE v1.0.4
         </div>
      </div>

      {/* Main Grid Layout - The Terminal */}
      <div className="flex-1 grid grid-cols-12 grid-rows-6 gap-px bg-zinc-800 border-t border-zinc-800 overflow-hidden">
        
        {/* Left Panel: Whale Watch (Primary Focus) */}
        <div className="col-span-12 md:col-span-4 lg:col-span-3 row-span-6 bg-zinc-950 relative overflow-hidden flex flex-col">
          <WhaleWatchTable />
        </div>

        {/* Center Top: Charting */}
        <div className="col-span-12 md:col-span-8 lg:col-span-9 row-span-4 bg-zinc-950 relative flex flex-col">
           <div className="absolute top-4 left-4 z-10 font-mono text-xs">
              <span className="text-zinc-500 mr-2">TICKER:</span>
              <span className="text-[#00C805] font-bold">SQURPHARMA</span>
              <span className="text-zinc-500 mx-2">|</span>
              <span className="text-zinc-300">LTP: 210.5</span>
              <span className="text-[#00C805] ml-2 text-[10px]">(+0.4%)</span>
           </div>
           <div className="flex-1">
              <ChartWidget />
           </div>
           
           {/* Order Book Overlay (Desktop) */}
           <div className="absolute top-0 right-0 bottom-0 w-48 bg-black/50 backdrop-blur-sm border-l border-zinc-800 hidden lg:block">
              <div className="p-2 border-b border-zinc-800 text-[10px] font-mono text-zinc-500 text-center">ORDER BOOK (L2)</div>
              <OrderBook />
           </div>
        </div>

        {/* Bottom Panel: MetaBrain Insights */}
        <div className="col-span-12 md:col-span-8 lg:col-span-9 row-span-2 bg-zinc-950 p-4 font-mono text-sm border-t border-zinc-800 relative">
           <div className="absolute top-0 left-0 bg-zinc-900 px-3 py-1 text-[10px] text-zinc-500 uppercase tracking-wider border-br border-zinc-800">
              MetaBrain Risk Assessment
           </div>
           
           <div className="mt-6 flex gap-4">
              <div className="flex-1">
                 <div className="flex items-center gap-2 mb-2">
                    <span className="text-[#00C805] font-bold">>> [SQURPHARMA]</span>
                    <span className="px-2 py-0.5 bg-yellow-500/10 text-yellow-500 text-[10px] border border-yellow-500/20 rounded-sm">RISK: MODERATE</span>
                 </div>
                 <p className="text-zinc-400 text-xs leading-relaxed">
                    DETECTED SILENT ACCUMULATION. VOLUME IS 4.2X AVG (20D) BUT PRICE VARIANCE IS &lt;0.5%. 
                    STATISTICAL PROBABILITY OF INSTITUTIONAL FLOORING IS 85%. 
                    <br/><br/>
                    <span className="text-zinc-500">ADVISORY:</span> MONITOR FOR VOLUME BREAKOUT ABOVE 212.0 LEVEL.
                 </p>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};