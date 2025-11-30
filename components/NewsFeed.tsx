
import React from 'react';
import { mockNews } from '../services/mockData';
import { Newspaper, ExternalLink, Clock, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export const NewsFeed: React.FC = () => {
  return (
    <div className="h-full flex flex-col">
       <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
          {mockNews.map((news) => (
             <div key={news.id} className="p-3 bg-[#0a1019] border border-white/5 rounded-lg hover:border-white/10 transition-colors group cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                   <span className="text-[10px] font-bold text-[#64748b] uppercase tracking-wider flex items-center gap-1">
                      <Newspaper size={10} /> {news.source}
                   </span>
                   <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase border ${
                      news.sentiment === 'positive' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                      news.sentiment === 'negative' ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' :
                      'bg-slate-500/10 text-slate-400 border-slate-500/20'
                   }`}>
                      {news.sentiment === 'positive' && <TrendingUp size={10} />}
                      {news.sentiment === 'negative' && <TrendingDown size={10} />}
                      {news.sentiment === 'neutral' && <Minus size={10} />}
                      {news.sentiment}
                   </div>
                </div>
                <h4 className="text-sm font-medium text-slate-200 leading-snug group-hover:text-[#ff6633] transition-colors mb-2">
                   {news.title}
                </h4>
                <div className="flex justify-between items-center text-[10px] text-[#64748b]">
                   <span className="flex items-center gap-1"><Clock size={10} /> {news.time}</span>
                   <ExternalLink size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};
