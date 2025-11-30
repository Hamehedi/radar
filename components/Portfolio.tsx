import React, { useState } from 'react';
import { mockPortfolio, mockPortfolioSummary } from '../services/mockData';
import { TrendingUp, TrendingDown, DollarSign, Wallet, PieChart, PlusCircle, MinusCircle } from 'lucide-react';

export const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'holdings' | 'orders'>('holdings');

  return (
    <div className="p-4 md:p-6 h-full overflow-y-auto flex flex-col gap-6 pb-20 md:pb-6">
       
       {/* Header Section */}
       <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Virtual Portfolio</h2>
            <p className="text-[#94a3b8]">Paper trading simulator (BDT). Real-time risk management.</p>
          </div>
          <button className="w-full md:w-auto px-4 py-3 md:py-2 bg-[#ff6633] text-white text-sm font-medium rounded hover:bg-[#e65c2e] transition shadow-lg shadow-orange-900/20 flex items-center justify-center gap-2">
                <PlusCircle size={16} /> New Trade
          </button>
       </div>

       {/* Key Metrics Grid */}
       <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#1f2937] p-4 rounded-xl border border-[#374151] relative overflow-hidden">
             <div className="text-[#94a3b8] text-xs font-bold uppercase tracking-wider mb-1">Total Equity</div>
             <div className="text-2xl font-bold text-white font-mono">৳ {mockPortfolioSummary.totalEquity.toLocaleString()}</div>
             <div className="absolute top-4 right-4 p-2 bg-[#112240] rounded-full text-[#ff6633]">
                <Wallet size={20} />
             </div>
          </div>
          
          <div className="bg-[#1f2937] p-4 rounded-xl border border-[#374151]">
             <div className="text-[#94a3b8] text-xs font-bold uppercase tracking-wider mb-1">Total P&L</div>
             <div className={`text-2xl font-bold font-mono ${mockPortfolioSummary.totalPL >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {mockPortfolioSummary.totalPL >= 0 ? '+' : ''}{mockPortfolioSummary.totalPL.toLocaleString()}
             </div>
             <div className={`text-xs ${mockPortfolioSummary.totalPL >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {mockPortfolioSummary.totalPLPercent}% All Time
             </div>
          </div>

          <div className="bg-[#1f2937] p-4 rounded-xl border border-[#374151]">
             <div className="text-[#94a3b8] text-xs font-bold uppercase tracking-wider mb-1">Daily P&L</div>
             <div className={`text-2xl font-bold font-mono ${mockPortfolioSummary.dailyPL >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {mockPortfolioSummary.dailyPL >= 0 ? '+' : ''}{mockPortfolioSummary.dailyPL.toLocaleString()}
             </div>
             <div className={`text-xs ${mockPortfolioSummary.dailyPL >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {mockPortfolioSummary.dailyPLPercent}% Today
             </div>
          </div>

          <div className="bg-[#1f2937] p-4 rounded-xl border border-[#374151]">
             <div className="text-[#94a3b8] text-xs font-bold uppercase tracking-wider mb-1">Cash Balance</div>
             <div className="text-2xl font-bold text-slate-300 font-mono">৳ {mockPortfolioSummary.cashBalance.toLocaleString()}</div>
             <div className="text-xs text-[#64748b]">Available to trade</div>
          </div>
       </div>

       {/* Equity Curve (Simulated Chart) */}
       <div className="bg-[#1f2937] rounded-xl border border-[#374151] p-4 md:p-6 min-h-[200px] md:min-h-[250px] relative flex flex-col">
           <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-white flex items-center gap-2"><TrendingUp size={18} className="text-[#ff6633]"/> Performance Curve</h3>
                <div className="flex gap-2">
                    <button className="text-xs bg-[#112240] text-white px-2 py-1 rounded">1M</button>
                    <button className="text-xs text-[#64748b] px-2 py-1">3M</button>
                    <button className="text-xs text-[#64748b] px-2 py-1">YTD</button>
                </div>
           </div>
           
           <div className="flex-1 flex items-end gap-1 px-2 md:px-4 pb-2 border-b border-l border-[#374151] relative">
              {/* Simulated Line Chart using CSS clip-path or simple bars for demo */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#ff6633]/10 to-transparent"></div>
              {Array.from({length: 30}).map((_, i) => (
                  <div key={i} className="flex-1 bg-[#ff6633]" style={{ 
                      height: `${30 + Math.random() * 40}%`, 
                      opacity: 0.3 + (i/30)*0.7,
                      borderRadius: '2px 2px 0 0'
                  }}></div>
              ))}
           </div>
       </div>

       {/* Holdings Table */}
       <div className="flex-1 bg-[#1f2937] rounded-xl border border-[#374151] flex flex-col overflow-hidden shadow-xl">
           <div className="p-4 border-b border-[#374151] flex gap-4 overflow-x-auto">
               <button 
                  onClick={() => setActiveTab('holdings')}
                  className={`text-sm font-medium pb-1 whitespace-nowrap ${activeTab === 'holdings' ? 'text-white border-b-2 border-[#ff6633]' : 'text-[#94a3b8]'}`}
               >
                   Open Positions
               </button>
               <button 
                  onClick={() => setActiveTab('orders')}
                  className={`text-sm font-medium pb-1 whitespace-nowrap ${activeTab === 'orders' ? 'text-white border-b-2 border-[#ff6633]' : 'text-[#94a3b8]'}`}
               >
                   Order History
               </button>
           </div>
           
           <div className="overflow-x-auto flex-1">
               <table className="w-full text-sm text-left whitespace-nowrap">
                   <thead className="text-xs text-[#94a3b8] uppercase bg-[#112240] border-b border-[#374151]">
                       <tr>
                           <th className="px-6 py-4">Ticker</th>
                           <th className="px-6 py-4 text-right">Qty</th>
                           <th className="px-6 py-4 text-right">Avg Cost</th>
                           <th className="px-6 py-4 text-right">LTP</th>
                           <th className="px-6 py-4 text-right">Market Value</th>
                           <th className="px-6 py-4 text-right">Gain/Loss</th>
                           <th className="px-6 py-4 text-center">Actions</th>
                       </tr>
                   </thead>
                   <tbody className="divide-y divide-[#374151]">
                       {mockPortfolio.map((pos) => (
                           <tr key={pos.symbol} className="hover:bg-[#374151]/50 transition-colors">
                               <td className="px-6 py-4 font-bold text-white">{pos.symbol}</td>
                               <td className="px-6 py-4 text-right font-mono text-[#e2e8f0]">{pos.shares.toLocaleString()}</td>
                               <td className="px-6 py-4 text-right font-mono text-[#94a3b8]">{pos.avgCost.toFixed(1)}</td>
                               <td className="px-6 py-4 text-right font-mono text-[#e2e8f0]">{pos.currentPrice.toFixed(1)}</td>
                               <td className="px-6 py-4 text-right font-mono text-white">৳ {pos.totalValue.toLocaleString()}</td>
                               <td className="px-6 py-4 text-right">
                                   <div className={`font-bold ${pos.gainLoss >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                                       {pos.gainLoss >= 0 ? '+' : ''}{pos.gainLoss.toLocaleString()}
                                   </div>
                                   <div className={`text-xs ${pos.gainLossPercent >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                                       {pos.gainLossPercent >= 0 ? '+' : ''}{pos.gainLossPercent}%
                                   </div>
                               </td>
                               <td className="px-6 py-4 flex justify-center gap-2">
                                   <button className="p-1.5 rounded bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white transition" title="Buy More">
                                       <PlusCircle size={16} />
                                   </button>
                                   <button className="p-1.5 rounded bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition" title="Sell">
                                       <MinusCircle size={16} />
                                   </button>
                               </td>
                           </tr>
                       ))}
                   </tbody>
               </table>
           </div>
       </div>

    </div>
  );
};