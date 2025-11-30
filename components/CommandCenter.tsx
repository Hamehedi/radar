import React, { useEffect, useState } from 'react';
import { mockLogs, mockEvolutionLog, mockNeuralMetrics } from '../services/mockData';
import { Cpu, Database, Activity, Zap, Shield, Server, RefreshCw, GitBranch, GitMerge, Brain } from 'lucide-react';

export const CommandCenter: React.FC = () => {
    const [trainingStep, setTrainingStep] = useState(0);

    // Simulate Neural Net Animation
    useEffect(() => {
        const interval = setInterval(() => {
            setTrainingStep(prev => (prev + 1) % 100);
        }, 100);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="p-4 md:p-6 h-full overflow-y-auto pb-20 md:pb-6">
            {/* Header */}
            <div className="mb-8 flex flex-col md:flex-row md:justify-between md:items-end gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                        <Brain className="text-[#ff6633]" /> GENESIS Engine (Self-Evolving)
                    </h2>
                    <p className="text-[#94a3b8]">Autonomous genetic optimization of financial algorithms.</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="px-3 py-1 bg-[#ff6633]/10 border border-[#ff6633]/30 rounded text-[#ff6633] text-xs font-mono flex items-center gap-2 shadow-[0_0_15px_rgba(255,102,51,0.2)]">
                        <Zap size={12} className="animate-pulse" />
                        LEARNING RATE: 0.0042
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                
                {/* Neural Network Visualizer */}
                <div className="lg:col-span-2 bg-[#0d1f36] rounded-xl border border-[#374151] overflow-hidden relative min-h-[300px] flex items-center justify-center">
                    <div className="absolute top-2 left-4 z-10">
                        <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                            <Activity size={12} className="text-emerald-400" /> Active Neural Pathways
                        </h3>
                    </div>
                    
                    {/* Simulated SVG Network */}
                    <svg className="w-full h-full opacity-60">
                        <defs>
                            <radialGradient id="nodeGrad" cx="50%" cy="50%" r="50%">
                                <stop offset="0%" stopColor="#ff6633" stopOpacity="0.8" />
                                <stop offset="100%" stopColor="#ff6633" stopOpacity="0" />
                            </radialGradient>
                        </defs>
                        {/* Connections */}
                        {Array.from({length: 20}).map((_, i) => (
                            <line 
                                key={i}
                                x1={Math.random() * 100 + "%"} 
                                y1={Math.random() * 100 + "%"} 
                                x2={Math.random() * 100 + "%"} 
                                y2={Math.random() * 100 + "%"} 
                                stroke="#ff6633" 
                                strokeWidth="0.5" 
                                strokeOpacity={Math.random() * 0.5}
                                className="animate-pulse"
                            />
                        ))}
                        {/* Nodes */}
                        {Array.from({length: 15}).map((_, i) => (
                            <circle 
                                key={i}
                                cx={Math.random() * 90 + 5 + "%"}
                                cy={Math.random() * 80 + 10 + "%"}
                                r={Math.random() * 3 + 2}
                                fill="url(#nodeGrad)"
                                className="animate-radar"
                                style={{ animationDelay: `${Math.random() * 2}s` }}
                            />
                        ))}
                    </svg>

                    {/* Overlay Stats */}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between font-mono text-xs">
                         <div className="text-emerald-400">EPOCH: {2450 + trainingStep}</div>
                         <div className="text-[#ff6633]">LOSS: {(0.023 - (trainingStep * 0.0001)).toFixed(5)}</div>
                    </div>
                </div>

                {/* Training Metrics Chart */}
                <div className="bg-[#1f2937] rounded-xl border border-[#374151] p-4 flex flex-col">
                    <h3 className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-4">Optimization Curve</h3>
                    <div className="flex-1 flex items-end justify-between gap-1 relative">
                        {mockNeuralMetrics.map((m, i) => (
                            <div key={i} className="flex-1 bg-emerald-500/20 rounded-t relative group" style={{ height: `${m.accuracy * 100}%` }}>
                                <div className="absolute bottom-0 w-full bg-emerald-500/50" style={{ height: `${(1-m.loss)*50}%` }}></div>
                                <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded whitespace-nowrap z-20">
                                    Acc: {m.accuracy}
                                </div>
                            </div>
                        ))}
                        {/* Trend Line */}
                        <div className="absolute top-0 right-0 p-2 bg-[#112240] rounded text-[10px] text-emerald-400 border border-emerald-500/20">
                            +12% Improvement
                        </div>
                    </div>
                </div>
            </div>

            {/* Evolution Log */}
            <div className="bg-[#0d1f36] rounded-xl border border-[#374151] overflow-hidden">
                <div className="p-3 bg-[#1f2937] border-b border-[#374151] flex justify-between items-center">
                    <span className="text-white font-bold text-sm flex items-center gap-2"><GitBranch size={16} /> Genetic Evolution Log</span>
                    <div className="text-[10px] text-[#64748b]">Real-time Strategy Mutations</div>
                </div>
                <div className="divide-y divide-[#374151]">
                    {mockEvolutionLog.map((log) => (
                        <div key={log.id} className="p-4 flex gap-4 items-center hover:bg-white/5 transition-colors">
                            <div className={`p-2 rounded-lg border ${
                                log.type === 'OPTIMIZATION' ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' :
                                log.type === 'GENERATION' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
                                'bg-rose-500/10 border-rose-500/30 text-rose-400'
                            }`}>
                                {log.type === 'OPTIMIZATION' && <RefreshCw size={16} />}
                                {log.type === 'GENERATION' && <GitMerge size={16} />}
                                {log.type === 'DEPRECATION' && <Shield size={16} />}
                            </div>
                            <div className="flex-1">
                                <div className="text-sm text-slate-200 font-medium">{log.message}</div>
                                <div className="text-xs text-[#64748b] mt-0.5">{new Date(log.timestamp).toLocaleTimeString()} • {log.metric} Impact: {log.improvement > 0 ? '+' : ''}{log.improvement}%</div>
                            </div>
                        </div>
                    ))}
                    <div className="p-4 flex gap-4 items-center opacity-50">
                        <div className="p-2 rounded-lg bg-[#374151] text-[#94a3b8]">
                            <Activity size={16} />
                        </div>
                        <div className="flex-1">
                            <div className="text-sm text-[#94a3b8] italic">Simulating next evolutionary step...</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};