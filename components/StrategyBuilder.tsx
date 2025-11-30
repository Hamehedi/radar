
import React, { useState } from 'react';
import { Layers, Plus, Play, Save } from 'lucide-react';

export const StrategyBuilder: React.FC = () => {
    const [rules, setRules] = useState([{ id: 1, indicator: 'RSI', operator: '<', value: 30 }]);

    const addRule = () => {
        setRules([...rules, { id: Date.now(), indicator: 'RSI', operator: '<', value: 30 }]);
    };

    return (
        <div className="p-6 h-full overflow-y-auto bg-[#050b14]">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                    <Layers className="text-[#ff6633]" /> No-Code Strategy Builder
                </h2>
                <p className="text-[#94a3b8]">Create algorithmic alerts without writing code.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-[#1f2937] border border-[#374151] rounded-xl p-6">
                    <h3 className="font-bold text-white mb-4">Entry Conditions</h3>
                    <div className="space-y-4">
                        {rules.map((rule, idx) => (
                            <div key={rule.id} className="flex items-center gap-2 bg-[#112240] p-3 rounded-lg border border-[#374151]">
                                <span className="text-xs font-bold text-[#ff6633] uppercase w-8">IF</span>
                                <select className="bg-[#0a1a2f] text-white text-sm p-2 rounded border border-[#374151]">
                                    <option>RSI (14)</option>
                                    <option>SMA (50)</option>
                                    <option>Volume</option>
                                    <option>MACD</option>
                                </select>
                                <select className="bg-[#0a1a2f] text-white text-sm p-2 rounded border border-[#374151]">
                                    <option>Less Than (&lt;)</option>
                                    <option>Greater Than (&gt;)</option>
                                    <option>Crosses Over</option>
                                </select>
                                <input type="number" className="w-20 bg-[#0a1a2f] text-white text-sm p-2 rounded border border-[#374151]" defaultValue={rule.value} />
                            </div>
                        ))}
                    </div>
                    <button onClick={addRule} className="mt-4 flex items-center gap-2 text-sm text-[#ff6633] hover:text-white font-bold">
                        <Plus size={16} /> Add Condition
                    </button>
                </div>

                <div className="space-y-6">
                     <div className="bg-[#1f2937] border border-[#374151] rounded-xl p-6">
                        <h3 className="font-bold text-white mb-4">Backtest Results (Simulated)</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-[#0a1a2f] rounded-lg text-center">
                                <div className="text-xs text-[#94a3b8] uppercase">Win Rate</div>
                                <div className="text-xl font-bold text-emerald-500">68%</div>
                            </div>
                            <div className="p-4 bg-[#0a1a2f] rounded-lg text-center">
                                <div className="text-xs text-[#94a3b8] uppercase">Total Return</div>
                                <div className="text-xl font-bold text-emerald-500">+14.2%</div>
                            </div>
                        </div>
                        <button className="w-full mt-6 py-3 bg-[#ff6633] text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-[#e65c2e] transition">
                            <Play size={18} /> Run Backtest
                        </button>
                     </div>
                </div>
            </div>
        </div>
    );
};
