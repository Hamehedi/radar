
import React, { useState } from 'react';
import { AssetMetric } from '../types';
import { DollarSign, Bitcoin, Coins, Gem, TrendingUp, TrendingDown } from 'lucide-react';

const mockAssets: AssetMetric[] = [
    { id: '1', symbol: 'USD/BDT', name: 'US Dollar', price: '124.50', change: '+0.5%', type: 'Forex' },
    { id: '2', symbol: 'EUR/BDT', name: 'Euro', price: '135.20', change: '-0.2%', type: 'Forex' },
    { id: '3', symbol: 'XAU/BDT', name: 'Gold (22k)', price: '112,000', change: '+1.2%', type: 'Gold' },
    { id: '4', symbol: 'BTC/USD', name: 'Bitcoin', price: '64,200', change: '+3.5%', type: 'Crypto' },
    { id: '5', symbol: 'BOND-5Y', name: 'Treasury Bond', price: '11.5%', change: '0.0%', type: 'Bond' },
];

export const AssetsHub: React.FC = () => {
    const [activeTab, setActiveTab] = useState('All');
    
    return (
        <div className="p-6 h-full overflow-y-auto bg-[#050b14]">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Global Assets Hub</h2>
                <p className="text-[#94a3b8]">Track Commodities, Forex, and Crypto markets alongside DSE.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockAssets.map(asset => (
                    <div key={asset.id} className="bg-[#1f2937] border border-[#374151] rounded-xl p-5 hover:border-[#ff6633] transition-colors group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-[#112240] rounded-lg text-white">
                                    {asset.type === 'Forex' && <DollarSign size={20} />}
                                    {asset.type === 'Gold' && <Gem size={20} className="text-yellow-400" />}
                                    {asset.type === 'Crypto' && <Bitcoin size={20} className="text-orange-500" />}
                                    {asset.type === 'Bond' && <Coins size={20} className="text-blue-400" />}
                                </div>
                                <div>
                                    <div className="font-bold text-white text-lg">{asset.symbol}</div>
                                    <div className="text-xs text-[#94a3b8]">{asset.name}</div>
                                </div>
                            </div>
                            <div className={`flex items-center gap-1 text-sm font-bold ${asset.change.startsWith('+') ? 'text-emerald-500' : asset.change.startsWith('-') ? 'text-rose-500' : 'text-slate-400'}`}>
                                {asset.change.startsWith('+') ? <TrendingUp size={14} /> : asset.change.startsWith('-') ? <TrendingDown size={14} /> : null}
                                {asset.change}
                            </div>
                        </div>
                        
                        <div className="flex items-baseline gap-2">
                             <span className="text-2xl font-mono font-bold text-white">{asset.price}</span>
                             {asset.type === 'Gold' && <span className="text-xs text-[#64748b]">BDT / Bhori</span>}
                             {asset.type === 'Forex' && <span className="text-xs text-[#64748b]">Kerb Market</span>}
                        </div>

                        {/* Simulated Mini Chart */}
                        <div className="h-12 mt-4 flex items-end gap-1 opacity-50">
                             {Array.from({length: 20}).map((_, i) => (
                                 <div key={i} className={`flex-1 rounded-t-sm ${asset.change.startsWith('+') ? 'bg-emerald-500' : 'bg-rose-500'}`} style={{ height: `${30 + Math.random() * 70}%` }}></div>
                             ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
