import React, { useState } from 'react';
import { X, DollarSign, Briefcase } from 'lucide-react';

interface TradeModalProps {
    onClose: () => void;
}

export const TradeModal: React.FC<TradeModalProps> = ({ onClose }) => {
    const [side, setSide] = useState<'buy' | 'sell'>('buy');
    const [qty, setQty] = useState(100);
    const price = 121.0;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
            <div className="bg-[#1f2937] w-full max-w-md rounded-2xl border border-white/10 shadow-2xl relative z-10 overflow-hidden animate-fade-in">
                
                {/* Header */}
                <div className="p-4 border-b border-white/5 flex justify-between items-center bg-[#112240]">
                    <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded bg-[#050b14] flex items-center justify-center font-bold text-white border border-white/10">SQ</div>
                         <div>
                             <h3 className="font-bold text-white">SQURPHARMA</h3>
                             <p className="text-xs text-[#94a3b8]">Square Pharmaceuticals PLC</p>
                         </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-[#94a3b8] hover:text-white transition">
                        <X size={20} />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6">
                    {/* Toggle */}
                    <div className="flex p-1 bg-[#050b14] rounded-lg mb-6 border border-white/5">
                        <button 
                            onClick={() => setSide('buy')}
                            className={`flex-1 py-2 rounded font-bold text-sm transition-all ${side === 'buy' ? 'bg-emerald-600 text-white shadow-lg' : 'text-[#64748b] hover:text-white'}`}
                        >
                            BUY
                        </button>
                        <button 
                            onClick={() => setSide('sell')}
                            className={`flex-1 py-2 rounded font-bold text-sm transition-all ${side === 'sell' ? 'bg-rose-600 text-white shadow-lg' : 'text-[#64748b] hover:text-white'}`}
                        >
                            SELL
                        </button>
                    </div>

                    {/* Inputs */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center bg-[#050b14] p-3 rounded-xl border border-white/5">
                            <span className="text-xs text-[#94a3b8] uppercase font-bold">Limit Price</span>
                            <div className="text-right">
                                <span className="text-white font-mono font-bold text-lg">121.0</span>
                                <span className="text-[#64748b] text-xs block">LTP</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center bg-[#050b14] p-3 rounded-xl border border-white/5">
                            <span className="text-xs text-[#94a3b8] uppercase font-bold">Quantity</span>
                            <input 
                                type="number" 
                                value={qty}
                                onChange={(e) => setQty(Number(e.target.value))}
                                className="w-24 bg-transparent text-right text-white font-mono font-bold text-lg focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="mt-6 p-4 bg-[#0a1019] rounded-xl border border-white/5 space-y-2">
                         <div className="flex justify-between text-xs text-[#94a3b8]">
                             <span>Est. Value</span>
                             <span className="font-mono">৳ {(qty * price).toLocaleString()}</span>
                         </div>
                         <div className="flex justify-between text-xs text-[#94a3b8]">
                             <span>Commission (0.4%)</span>
                             <span className="font-mono">৳ {(qty * price * 0.004).toFixed(2)}</span>
                         </div>
                         <div className="pt-2 border-t border-white/5 flex justify-between text-sm font-bold text-white">
                             <span>Total</span>
                             <span className="font-mono text-[#ff6633]">৳ {(qty * price * 1.004).toLocaleString()}</span>
                         </div>
                    </div>

                    <button className={`w-full mt-6 py-4 rounded-xl font-bold text-white shadow-xl transition-transform active:scale-95 ${side === 'buy' ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-rose-600 hover:bg-rose-500'}`}>
                        {side === 'buy' ? 'PLACE BUY ORDER' : 'PLACE SELL ORDER'}
                    </button>
                    
                    <p className="text-center text-[10px] text-[#64748b] mt-3">
                        Paper Trading Mode • No Real Money Involved
                    </p>
                </div>
            </div>
        </div>
    );
};