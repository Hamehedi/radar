import React, { useEffect, useState } from 'react';
import { subscribeToEvolution } from '../services/evolutionEngine';
import { EvolutionEvent } from '../types';
import { Cpu, Zap, ArrowUp } from 'lucide-react';

export const EvolutionToast: React.FC = () => {
    const [event, setEvent] = useState<EvolutionEvent | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const unsub = subscribeToEvolution((newEvent) => {
            setEvent(newEvent);
            setVisible(true);
            const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'); // Subtle tech chirp
            audio.volume = 0.2;
            audio.play().catch(() => {}); // Ignore auto-play blocks

            // Auto hide after 5s
            setTimeout(() => setVisible(false), 6000);
        });
        return unsub;
    }, []);

    if (!visible || !event) return null;

    return (
        <div className="fixed top-20 right-4 md:right-8 z-[100] animate-fade-in">
            <div className="bg-[#0f1623]/90 backdrop-blur-xl border border-[#ff6633]/30 shadow-[0_0_30px_rgba(255,102,51,0.2)] rounded-lg p-4 w-80 relative overflow-hidden group cursor-pointer" onClick={() => setVisible(false)}>
                {/* Scanning Light Effect */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#ff6633] to-transparent animate-ticker"></div>
                
                <div className="flex items-start gap-3">
                    <div className="mt-1 p-2 bg-[#ff6633]/10 rounded-full text-[#ff6633] animate-pulse">
                        <Cpu size={18} />
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#ff6633]">System Evolved</span>
                            <span className="text-[10px] text-[#64748b]">{new Date(event.timestamp).toLocaleTimeString()}</span>
                        </div>
                        <p className="text-xs font-bold text-white leading-snug mb-2">{event.message}</p>
                        
                        <div className="flex items-center gap-2 px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded w-fit">
                            <ArrowUp size={10} className="text-emerald-500" />
                            <span className="text-[10px] font-mono text-emerald-400">
                                {event.metric} improved by {event.improvement}%
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};