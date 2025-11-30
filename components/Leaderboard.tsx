import React from 'react';
import { mockLeaderboard } from '../services/mockData';
import { Trophy, Medal, TrendingUp, User } from 'lucide-react';

export const Leaderboard: React.FC = () => {
  return (
    <div className="p-6 h-full overflow-y-auto">
       <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-2 flex items-center justify-center gap-3">
            <Trophy className="text-yellow-400" size={32} /> Trader Leaderboard
          </h2>
          <p className="text-[#94a3b8]">Top performing Paper Traders this week.</p>
       </div>

       {/* Top 3 Podium */}
       <div className="flex justify-center items-end gap-4 mb-12">
          {/* 2nd Place */}
          <div className="flex flex-col items-center">
             <div className="w-16 h-16 rounded-full border-2 border-slate-400 bg-[#1f2937] flex items-center justify-center text-slate-300 font-bold text-xl mb-2 relative">
                {mockLeaderboard[1].avatar}
                <div className="absolute -bottom-3 px-2 py-0.5 bg-slate-500 rounded text-[10px] text-white font-bold">2nd</div>
             </div>
             <div className="font-bold text-white">{mockLeaderboard[1].username}</div>
             <div className="text-emerald-400 font-mono text-sm">+{mockLeaderboard[1].return}%</div>
          </div>
          
          {/* 1st Place */}
          <div className="flex flex-col items-center pb-6">
             <div className="w-24 h-24 rounded-full border-4 border-yellow-400 bg-[#1f2937] flex items-center justify-center text-yellow-400 font-bold text-3xl mb-2 relative shadow-[0_0_30px_rgba(250,204,21,0.3)]">
                <Trophy size={32} />
                <div className="absolute -bottom-3 px-3 py-1 bg-yellow-500 rounded text-xs text-black font-bold">1st</div>
             </div>
             <div className="font-bold text-white text-lg">{mockLeaderboard[0].username}</div>
             <div className="text-emerald-400 font-mono font-bold">+{mockLeaderboard[0].return}%</div>
          </div>

          {/* 3rd Place */}
          <div className="flex flex-col items-center">
             <div className="w-16 h-16 rounded-full border-2 border-[#ff6633] bg-[#1f2937] flex items-center justify-center text-[#ff6633] font-bold text-xl mb-2 relative">
                {mockLeaderboard[2].avatar}
                <div className="absolute -bottom-3 px-2 py-0.5 bg-[#ad4923] rounded text-[10px] text-white font-bold">3rd</div>
             </div>
             <div className="font-bold text-white">{mockLeaderboard[2].username}</div>
             <div className="text-emerald-400 font-mono text-sm">+{mockLeaderboard[2].return}%</div>
          </div>
       </div>

       {/* List View */}
       <div className="bg-[#1f2937] rounded-xl border border-[#374151] overflow-hidden max-w-3xl mx-auto">
          <table className="w-full text-left">
             <thead className="bg-[#112240] text-xs uppercase text-[#94a3b8]">
                <tr>
                   <th className="px-6 py-4">Rank</th>
                   <th className="px-6 py-4">Trader</th>
                   <th className="px-6 py-4 text-right">Win Rate</th>
                   <th className="px-6 py-4 text-right">Total Profit</th>
                   <th className="px-6 py-4 text-right">Return</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-[#374151]">
                {mockLeaderboard.slice(3).map((user, i) => (
                   <tr key={user.id} className="hover:bg-white/5 transition">
                      <td className="px-6 py-4 font-mono text-[#64748b]">#{i + 4}</td>
                      <td className="px-6 py-4 flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-[#0a1a2f] flex items-center justify-center text-xs text-[#94a3b8]">
                            {user.avatar}
                         </div>
                         <span className="font-bold text-white">{user.username}</span>
                      </td>
                      <td className="px-6 py-4 text-right font-mono text-[#e2e8f0]">{user.winRate}%</td>
                      <td className="px-6 py-4 text-right font-mono text-[#e2e8f0]">৳ {user.profit.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right font-bold text-emerald-400">+{user.return}%</td>
                   </tr>
                ))}
             </tbody>
          </table>
       </div>
    </div>
  );
};