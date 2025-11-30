import React, { useState } from 'react';
import { X, Share2, Download, Instagram, Facebook, Copy } from 'lucide-react';

interface ShareModalProps {
    onClose?: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ onClose }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // Close handler fallback
    const handleClose = () => {
        if (onClose) onClose();
    };

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={handleClose}></div>
            
            <div className="bg-[#1f2937] w-full max-w-sm rounded-2xl border border-white/10 shadow-2xl relative z-10 overflow-hidden animate-fade-in flex flex-col">
                <div className="p-4 border-b border-white/5 flex justify-between items-center bg-[#112240]">
                    <h3 className="font-bold text-white flex items-center gap-2">
                        <Share2 size={16} className="text-[#ff6633]" /> Share Alpha
                    </h3>
                    <button onClick={handleClose} className="p-2 hover:bg-white/10 rounded-full text-[#94a3b8] hover:text-white transition">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6 flex flex-col items-center">
                    {/* The Card Preview */}
                    <div className="w-full aspect-[4/5] bg-gradient-to-br from-[#0a1a2f] to-[#050b14] rounded-xl border border-white/10 p-6 flex flex-col relative overflow-hidden shadow-2xl mb-6">
                        {/* Watermark/Noise */}
                        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'1\'/%3E%3C/svg%3E")'}}></div>
                        
                        <div className="flex justify-between items-center mb-8 relative z-10">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded bg-[#ff6633] flex items-center justify-center font-bold text-white text-xs">WSR</div>
                                <span className="text-white font-bold text-sm tracking-wider">RADAR BD</span>
                            </div>
                            <div className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase rounded border border-emerald-500/30">
                                Trade Verified
                            </div>
                        </div>

                        <div className="flex-1 relative z-10">
                            <div className="text-[#94a3b8] text-xs font-bold uppercase mb-1">Profit/Loss</div>
                            <div className="text-4xl font-mono font-bold text-emerald-500 mb-2">+৳ 26,000</div>
                            <div className="text-sm text-white font-bold mb-6">SQURPHARMA <span className="text-[#64748b] font-normal">| 2,500 Qty</span></div>
                            
                            <div className="w-full h-16 flex items-end gap-1 mb-4">
                                {[30, 45, 35, 50, 65, 55, 70, 85, 80, 95].map((h, i) => (
                                    <div key={i} className="flex-1 bg-emerald-500" style={{height: `${h}%`, opacity: 0.5 + (i/10)*0.5}}></div>
                                ))}
                            </div>
                        </div>

                        <div className="relative z-10 pt-4 border-t border-white/10 text-[10px] text-[#64748b] text-center uppercase tracking-widest">
                            Institutional Intelligence
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="grid grid-cols-2 gap-3 w-full">
                        <button className="flex items-center justify-center gap-2 py-3 bg-[#1f2937] hover:bg-[#374151] border border-[#374151] rounded-lg text-white text-xs font-bold transition">
                            <Instagram size={16} className="text-pink-500" /> Story
                        </button>
                        <button className="flex items-center justify-center gap-2 py-3 bg-[#1f2937] hover:bg-[#374151] border border-[#374151] rounded-lg text-white text-xs font-bold transition">
                            <Facebook size={16} className="text-blue-500" /> Post
                        </button>
                        <button className="flex items-center justify-center gap-2 py-3 bg-[#1f2937] hover:bg-[#374151] border border-[#374151] rounded-lg text-white text-xs font-bold transition">
                            <Download size={16} /> Save Image
                        </button>
                        <button onClick={handleCopy} className="flex items-center justify-center gap-2 py-3 bg-[#ff6633] hover:bg-[#e65c2e] rounded-lg text-white text-xs font-bold transition shadow-lg">
                            {copied ? <span className="text-white">Copied!</span> : <><Copy size={16} /> Copy Link</>}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};