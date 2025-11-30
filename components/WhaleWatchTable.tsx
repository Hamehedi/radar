
import React from 'react';

// Types matching the API response
interface WhaleAlert {
  id: number;
  ticker: string;
  time: string;
  ltp: number;
  vol_ratio: number;
  accumulation_score: number;
  alert_type: "SILENT_ACCUMULATION" | "VOLUME_BREAKOUT" | "FOREIGN_DUMP";
}

const mockData: WhaleAlert[] = [
  { id: 1, ticker: "SQURPHARMA", time: "10:42:15", ltp: 210.5, vol_ratio: 4.2, accumulation_score: 92.5, alert_type: "SILENT_ACCUMULATION" },
  { id: 2, ticker: "LHBL", time: "10:45:00", ltp: 68.2, vol_ratio: 3.1, accumulation_score: 85.0, alert_type: "VOLUME_BREAKOUT" },
  { id: 3, ticker: "GP", time: "11:02:30", ltp: 240.1, vol_ratio: 1.2, accumulation_score: 15.0, alert_type: "FOREIGN_DUMP" },
  { id: 4, ticker: "BATBC", time: "11:15:45", ltp: 518.0, vol_ratio: 0.8, accumulation_score: 45.0, alert_type: "SILENT_ACCUMULATION" },
  { id: 5, ticker: "BEACONPHAR", time: "11:30:12", ltp: 245.0, vol_ratio: 2.5, accumulation_score: 78.0, alert_type: "VOLUME_BREAKOUT" },
  { id: 6, ticker: "OLYMPIC", time: "11:45:30", ltp: 162.4, vol_ratio: 3.8, accumulation_score: 89.0, alert_type: "SILENT_ACCUMULATION" },
];

export const WhaleWatchTable: React.FC = () => {
  return (
    <div className="w-full h-full bg-zinc-950 border border-zinc-800 rounded-sm overflow-hidden flex flex-col font-mono text-xs">
      {/* Header - Terminal Style */}
      <div className="bg-zinc-900 px-4 py-2 border-b border-zinc-800 flex justify-between items-center shrink-0">
        <h3 className="text-zinc-400 uppercase tracking-widest flex items-center gap-2">
          <span className="w-2 h-2 bg-[#00C805] rounded-full animate-pulse shadow-[0_0_10px_#00C805]"></span>
          Genesis Stream // Whale Radar
        </h3>
        <span className="border border-zinc-700 text-zinc-500 text-[10px] px-2 py-0.5 rounded-sm bg-zinc-900/50">
          LIVE FEED
        </span>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-5 px-4 py-2 bg-zinc-950 text-[10px] text-zinc-500 uppercase border-b border-zinc-900 tracking-wider">
        <div className="col-span-1">Ticker</div>
        <div className="col-span-1 text-right">LTP (BDT)</div>
        <div className="col-span-1 text-right">Vol Ratio</div>
        <div className="col-span-1 text-right">Score</div>
        <div className="col-span-1 text-center">Signal</div>
      </div>

      {/* Data Rows */}
      <div className="flex-1 overflow-y-auto bg-zinc-950 scrollbar-hide">
        <div className="flex flex-col">
          {mockData.map((item) => (
            <div 
              key={item.id} 
              className="grid grid-cols-5 px-4 py-3 border-b border-zinc-900 hover:bg-zinc-900/50 transition-colors cursor-pointer group"
            >
              {/* Ticker */}
              <div className="col-span-1 font-bold text-zinc-100 group-hover:text-[#00C805] transition-colors">
                {item.ticker}
              </div>

              {/* LTP */}
              <div className="col-span-1 text-right text-zinc-300 font-mono">
                {item.ltp.toFixed(1)}
              </div>

              {/* Vol Ratio */}
              <div className="col-span-1 text-right">
                <span className={
                  item.vol_ratio > 3 ? "text-[#00C805] font-bold" : "text-zinc-500"
                }>
                  {item.vol_ratio}x
                </span>
              </div>

              {/* Accumulation Score */}
              <div className="col-span-1 text-right">
                <span className={`px-1.5 py-0.5 rounded-sm text-[10px] font-bold font-mono ${
                  item.accumulation_score > 80 ? "bg-[#00C805]/10 text-[#00C805] shadow-[0_0_10px_rgba(0,200,5,0.1)]" : "text-zinc-600"
                }`}>
                  {item.accumulation_score}
                </span>
              </div>

              {/* Alert Type */}
              <div className="col-span-1 flex justify-center items-center">
                {item.alert_type === 'FOREIGN_DUMP' ? (
                   <span className="bg-[#FF3333]/10 text-[#FF3333] px-2 py-0.5 text-[9px] border border-[#FF3333]/20 rounded-sm font-bold tracking-wider">DUMP</span>
                ) : (
                   <span className="bg-[#00C805]/10 text-[#00C805] px-2 py-0.5 text-[9px] border border-[#00C805]/20 rounded-sm animate-pulse font-bold tracking-wider">
                     ACCUM
                   </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
