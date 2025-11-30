import React from 'react';
import { mockIndices } from '../services/mockData';

export const Treemap: React.FC = () => {
  const sectors = [
    { name: 'Pharma', value: 40, change: 2.5, color: '#10b981' },
    { name: 'Banks', value: 25, change: 0.8, color: '#10b981' },
    { name: 'Engineering', value: 15, change: -1.2, color: '#f43f5e' },
    { name: 'Textile', value: 10, change: -0.5, color: '#f43f5e' },
    { name: 'Fuel & Power', value: 10, change: 1.1, color: '#10b981' },
  ];

  return (
    <div className="w-full h-full flex flex-col">
       <div className="flex-1 grid grid-cols-4 grid-rows-2 gap-1">
          {sectors.map((sector, i) => (
             <div 
                key={sector.name}
                className={`
                    relative group overflow-hidden border border-white/5 rounded-sm p-3
                    ${i === 0 ? 'col-span-2 row-span-2' : ''}
                    ${i === 1 ? 'col-span-2 row-span-1' : ''}
                `}
                style={{ backgroundColor: `${sector.color}20` }}
             >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10 h-full flex flex-col justify-between">
                    <div>
                        <div className="font-bold text-white text-xs md:text-sm">{sector.name}</div>
                        <div className="text-[10px] text-white/60">{sector.value}% M.Cap</div>
                    </div>
                    <div className="text-lg md:text-xl font-bold text-white">
                        {sector.change > 0 ? '+' : ''}{sector.change}%
                    </div>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};