import React from 'react';

export const OrderBook: React.FC = () => {
  const asks = [
    { price: 121.5, vol: 5000, total: 5000 },
    { price: 121.4, vol: 1200, total: 6200 },
    { price: 121.2, vol: 500, total: 6700 },
    { price: 121.1, vol: 200, total: 6900 },
    { price: 121.0, vol: 15000, total: 21900 },
  ];
  const bids = [
    { price: 120.9, vol: 2500, total: 2500 },
    { price: 120.8, vol: 8000, total: 10500 },
    { price: 120.5, vol: 12000, total: 22500 },
    { price: 120.0, vol: 5000, total: 27500 },
  ];

  const maxTotal = 30000;

  return (
    <div className="h-full flex flex-col text-xs font-mono">
       <div className="flex-1 flex flex-col justify-end space-y-[1px]">
          {asks.reverse().map((row, i) => (
             <div key={i} className="flex justify-between items-center relative px-2 py-0.5 group hover:bg-white/5">
                <div className="absolute top-0 bottom-0 right-0 bg-rose-500/10 transition-all duration-300" style={{ width: `${(row.total / maxTotal) * 100}%` }}></div>
                <span className="text-rose-400 relative z-10">{row.price.toFixed(1)}</span>
                <span className="text-[#94a3b8] relative z-10">{row.vol.toLocaleString()}</span>
             </div>
          ))}
       </div>
       
       <div className="py-2 border-y border-white/5 bg-[#0a1019] text-center font-bold text-lg text-white my-1">
          121.0
       </div>

       <div className="flex-1 flex flex-col justify-start space-y-[1px]">
          {bids.map((row, i) => (
             <div key={i} className="flex justify-between items-center relative px-2 py-0.5 group hover:bg-white/5">
                <div className="absolute top-0 bottom-0 right-0 bg-emerald-500/10 transition-all duration-300" style={{ width: `${(row.total / maxTotal) * 100}%` }}></div>
                <span className="text-emerald-400 relative z-10">{row.price.toFixed(1)}</span>
                <span className="text-[#94a3b8] relative z-10">{row.vol.toLocaleString()}</span>
             </div>
          ))}
       </div>
    </div>
  );
};