import React from 'react';
import { BookOpen, PlayCircle, Award } from 'lucide-react';

export const Learn: React.FC = () => {
  const modules = [
    { title: 'Market Basics 101', desc: 'Understanding DSE, CSE and how IPOs work in Bangladesh.', progress: 100 },
    { title: 'Technical Analysis', desc: 'Mastering Candlesticks, RSI, and Moving Averages.', progress: 45 },
    { title: 'Risk Management', desc: 'Position sizing and stop-loss strategies for safety.', progress: 0 },
  ];

  return (
    <div className="p-6 h-full overflow-y-auto">
       <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Learning Academy</h2>
          <p className="text-[#94a3b8]">Financial literacy modules to help you navigate the market safely.</p>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {modules.map((mod, idx) => (
               <div key={idx} className="bg-[#1f2937] rounded-xl border border-[#374151] overflow-hidden flex flex-col">
                   <div className="h-32 bg-[#112240] flex items-center justify-center relative">
                        <BookOpen size={32} className="text-[#374151]" />
                        <div className="absolute top-4 right-4 bg-[#0a1a2f]/80 p-1.5 rounded-full text-[#ff6633]">
                            <PlayCircle size={20} />
                        </div>
                   </div>
                   <div className="p-5 flex-1 flex flex-col">
                       <h3 className="text-lg font-bold text-white mb-2">{mod.title}</h3>
                       <p className="text-sm text-[#94a3b8] mb-6 flex-1">{mod.desc}</p>
                       
                       <div className="mt-auto">
                           <div className="flex justify-between text-xs text-[#64748b] mb-1">
                               <span>Progress</span>
                               <span>{mod.progress}%</span>
                           </div>
                           <div className="h-2 bg-[#0a1a2f] rounded-full overflow-hidden border border-[#374151]">
                               <div className="h-full bg-[#ff6633]" style={{ width: `${mod.progress}%` }}></div>
                           </div>
                       </div>
                   </div>
               </div>
           ))}
       </div>
    </div>
  );
};