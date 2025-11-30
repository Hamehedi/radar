import React from 'react';
import { mockScreener } from '../services/mockData';
import { Filter, Download, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export const Screener: React.FC = () => {
  return (
    <div className="p-6 h-full flex flex-col">
       <div className="mb-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">Stock Screener</h2>
            <p className="text-[#94a3b8]">Filter stocks based on fundamental, technical, and AI forecast metrics.</p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-3 py-2 bg-[#1f2937] text-[#e2e8f0] text-sm rounded border border-[#374151] hover:bg-[#374151]">
                <Filter size={16} /> Filters
            </button>
            <button className="flex items-center gap-2 px-3 py-2 bg-[#1f2937] text-[#e2e8f0] text-sm rounded border border-[#374151] hover:bg-[#374151]">
                <Download size={16} /> Export CSV
            </button>
          </div>
       </div>

       <div className="bg-[#1f2937] rounded-xl border border-[#374151] overflow-hidden flex-1 shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-[#94a3b8] uppercase bg-[#112240] border-b border-[#374151]">
                <tr>
                    <th className="px-6 py-4 font-semibold">Symbol</th>
                    <th className="px-6 py-4 font-semibold">Sector</th>
                    <th className="px-6 py-4 text-right font-semibold">LTP</th>
                    <th className="px-6 py-4 text-right font-semibold">Change</th>
                    <th className="px-6 py-4 text-right font-semibold">PE Ratio</th>
                    <th className="px-6 py-4 text-center font-semibold">RSI (14)</th>
                    <th className="px-6 py-4 text-center font-semibold">AI Forecast (5D)</th>
                    <th className="px-6 py-4 text-right font-semibold">Volume</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-[#374151]">
                {mockScreener.map((row) => (
                    <tr key={row.symbol} className="hover:bg-[#374151]/50 transition-colors group">
                        <td className="px-6 py-4 font-bold text-white group-hover:text-[#ff6633] transition-colors">{row.symbol}</td>
                        <td className="px-6 py-4 text-[#e2e8f0]">{row.sector}</td>
                        <td className="px-6 py-4 text-right font-mono text-[#e2e8f0]">{row.ltp}</td>
                        <td className={`px-6 py-4 text-right font-medium ${row.change >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                            {row.change > 0 ? '+' : ''}{row.change}
                        </td>
                        <td className="px-6 py-4 text-right text-[#e2e8f0]">{row.pe}</td>
                        <td className="px-6 py-4 text-center">
                            <span className={`px-2 py-1 rounded text-xs font-bold ${
                                row.rsi > 70 ? 'bg-rose-500/20 text-rose-400' : 
                                row.rsi < 30 ? 'bg-emerald-500/20 text-emerald-400' : 
                                'bg-[#112240] text-[#94a3b8]'
                            }`}>
                                {row.rsi}
                            </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                            {row.aiForecast === 'Up' && <div className="flex items-center justify-center gap-1 text-emerald-500"><TrendingUp size={14} /> Bullish</div>}
                            {row.aiForecast === 'Down' && <div className="flex items-center justify-center gap-1 text-rose-500"><TrendingDown size={14} /> Bearish</div>}
                            {row.aiForecast === 'Flat' && <div className="flex items-center justify-center gap-1 text-[#94a3b8]"><Minus size={14} /> Neutral</div>}
                        </td>
                        <td className="px-6 py-4 text-right text-[#94a3b8] font-mono">{row.volume}</td>
                    </tr>
                ))}
                </tbody>
            </table>
          </div>
       </div>
    </div>
  );
};