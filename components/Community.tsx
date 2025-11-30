

import React, { useState } from 'react';
import { mockCommunityPosts } from '../services/mockData';
import { Users, MessageSquare, ThumbsUp, TrendingUp, TrendingDown, Clock, Search, Send } from 'lucide-react';

export const Community: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'bullish' | 'bearish'>('all');

  return (
    <div className="h-full flex flex-col p-4 md:p-6 pb-24 md:pb-6 overflow-hidden bg-[#050b14]">
      {/* Header */}
      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <Users className="text-[#ff6633]" /> Trader Community
          </h2>
          <p className="text-[#94a3b8]">Discuss trends, share charts, and gauge sentiment.</p>
        </div>
        <div className="relative w-full md:w-auto">
             <Search className="absolute left-3 top-2.5 text-[#64748b]" size={16} />
             <input type="text" placeholder="Search ticker (e.g. $BATBC)" className="w-full md:w-64 pl-9 pr-4 py-2 bg-[#1f2937] border border-[#374151] rounded-lg text-sm text-white focus:border-[#ff6633] focus:outline-none" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4 border-b border-white/5 pb-1">
          <button onClick={() => setActiveTab('all')} className={`px-4 py-2 text-sm font-bold ${activeTab === 'all' ? 'text-white border-b-2 border-[#ff6633]' : 'text-[#94a3b8]'}`}>All Posts</button>
          <button onClick={() => setActiveTab('bullish')} className={`px-4 py-2 text-sm font-bold ${activeTab === 'bullish' ? 'text-emerald-400 border-b-2 border-emerald-400' : 'text-[#94a3b8]'}`}>Bullish</button>
          <button onClick={() => setActiveTab('bearish')} className={`px-4 py-2 text-sm font-bold ${activeTab === 'bearish' ? 'text-rose-400 border-b-2 border-rose-400' : 'text-[#94a3b8]'}`}>Bearish</button>
      </div>

      {/* New Post Input (Simulated) */}
      <div className="bg-[#1f2937] p-4 rounded-xl border border-[#374151] mb-6 flex gap-3">
           <div className="w-10 h-10 rounded-full bg-[#112240] flex items-center justify-center text-[#94a3b8] font-bold">ME</div>
           <div className="flex-1 relative">
               <input type="text" placeholder="Share your thoughts or chart..." className="w-full h-10 bg-transparent text-white placeholder-[#64748b] focus:outline-none" />
           </div>
           <button className="p-2 bg-[#ff6633] text-white rounded-lg hover:bg-[#e65c2e] transition shadow-lg">
               <Send size={18} />
           </button>
      </div>

      {/* Feed */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
          {mockCommunityPosts.filter(p => activeTab === 'all' || p.sentiment.toLowerCase() === activeTab).map((post) => (
              <div key={post.id} className="bg-[#1f2937] p-5 rounded-xl border border-[#374151] hover:border-white/20 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#0a1a2f] flex items-center justify-center text-lg shadow-inner">
                              {post.avatar}
                          </div>
                          <div>
                              <div className="font-bold text-white text-sm">{post.user}</div>
                              <div className="text-[10px] text-[#94a3b8] flex items-center gap-1">
                                  <Clock size={10} /> {post.time}
                              </div>
                          </div>
                      </div>
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase border flex items-center gap-1 ${
                          post.sentiment === 'Bullish' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                      }`}>
                          {post.sentiment === 'Bullish' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                          {post.sentiment}
                      </span>
                  </div>

                  <p className="text-sm text-slate-300 mb-2 leading-relaxed">{post.text}</p>
                  <span className="text-xs text-blue-400 font-bold mb-4 block">{post.tag}</span>

                  <div className="flex gap-4 border-t border-white/5 pt-3">
                      <button className="flex items-center gap-2 text-xs text-[#94a3b8] hover:text-white transition">
                          <ThumbsUp size={14} /> {post.likes}
                      </button>
                      <button className="flex items-center gap-2 text-xs text-[#94a3b8] hover:text-white transition">
                          <MessageSquare size={14} /> {post.comments}
                      </button>
                  </div>
              </div>
          ))}
      </div>
    </div>
  );
};