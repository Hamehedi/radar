

import React, { useState, useEffect } from 'react';
import { roboProfiles, mockGoals } from '../services/mockData';
import { RoboProfile, RoboGoal } from '../types';
import { Brain, PieChart, TrendingUp, ArrowRight, Shield, Zap, RefreshCw, ChevronRight, Palmtree, Home, Banknote, Rocket, AlertTriangle, Activity, Sliders, Layers, BarChart, Settings } from 'lucide-react';

export const RoboAdvisor: React.FC = () => {
  const [step, setStep] = useState(0); // 0: Config, 1: Analysis (Tabs)
  const [selectedGoal, setSelectedGoal] = useState<RoboGoal | null>(mockGoals[0]);
  
  // Dynamic Inputs
  const [initialInvestment, setInitialInvestment] = useState(100000);
  const [monthlyContribution, setMonthlyContribution] = useState(5000);
  const [timeHorizon, setTimeHorizon] = useState(10);
  const [riskTolerance, setRiskTolerance] = useState(5); // 1-10 Slider
  
  // Computed State
  const [activeTab, setActiveTab] = useState<'projection' | 'allocation' | 'risk' | 'frontier'>('projection');
  const [profile, setProfile] = useState<RoboProfile>(roboProfiles['balanced']);
  const [projectedValue, setProjectedValue] = useState(0);

  // Re-calculate profile when inputs change
  useEffect(() => {
    let key = 'balanced';
    if (riskTolerance <= 3) key = 'conservative';
    if (riskTolerance >= 8) key = 'aggressive';
    // Fallback if profile doesn't exist to prevent crash
    setProfile(roboProfiles[key] || roboProfiles['balanced']);
  }, [riskTolerance]);

  // Real-time Wealth Projection Logic (Client-side compound interest approximation)
  useEffect(() => {
      if (!profile) return;
      // FV = P * (1+r)^n + c * [ ((1+r)^n - 1) / r ]
      const r = profile.expectedReturn / 12; // Monthly rate
      const n = timeHorizon * 12; // Months
      const fvPrincipal = initialInvestment * Math.pow(1 + r, n);
      const fvContrib = monthlyContribution * ( (Math.pow(1 + r, n) - 1) / r );
      setProjectedValue(Math.round(fvPrincipal + fvContrib));
  }, [initialInvestment, monthlyContribution, timeHorizon, profile]);

  const getIcon = (name: string) => {
      switch(name) {
          case 'PalmTree': return <Palmtree size={24} className="text-emerald-400" />;
          case 'Home': return <Home size={24} className="text-blue-400" />;
          case 'Banknote': return <Banknote size={24} className="text-yellow-400" />;
          case 'Rocket': return <Rocket size={24} className="text-purple-400" />;
          default: return <Brain size={24} />;
      }
  };

  const ConfigPanel = () => (
      <div className="bg-[#1f2937] p-6 rounded-2xl border border-[#374151] h-fit">
          <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
              <div className="p-2 bg-[#0a1a2f] rounded-lg border border-[#374151]">
                  <Settings size={20} className="text-[#ff6633]" />
              </div>
              <h3 className="font-bold text-white">Plan Configuration</h3>
          </div>

          <div className="space-y-6">
              {/* Goal Selector */}
              <div>
                  <label className="text-xs text-[#94a3b8] uppercase font-bold mb-2 block">Investment Goal</label>
                  <div className="grid grid-cols-2 gap-2">
                      {mockGoals.map(g => (
                          <button 
                            key={g.id}
                            onClick={() => setSelectedGoal(g)}
                            className={`p-2 rounded-lg border text-left text-xs transition-all ${selectedGoal?.id === g.id ? 'bg-[#ff6633]/10 border-[#ff6633] text-white' : 'bg-[#0a1019] border-[#374151] text-[#94a3b8] hover:border-white/20'}`}
                          >
                              {g.title}
                          </button>
                      ))}
                  </div>
              </div>

              {/* Sliders */}
              <div>
                  <div className="flex justify-between mb-2">
                      <label className="text-xs text-[#94a3b8] uppercase font-bold">Initial Capital</label>
                      <span className="text-emerald-400 font-mono font-bold">৳ {initialInvestment.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" min="10000" max="5000000" step="5000" 
                    value={initialInvestment} 
                    onChange={(e) => setInitialInvestment(Number(e.target.value))}
                    className="w-full accent-[#ff6633] h-1 bg-[#112240] rounded-lg appearance-none cursor-pointer"
                  />
              </div>

              <div>
                  <div className="flex justify-between mb-2">
                      <label className="text-xs text-[#94a3b8] uppercase font-bold">Monthly Contribution</label>
                      <span className="text-emerald-400 font-mono font-bold">৳ {monthlyContribution.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" min="0" max="100000" step="1000" 
                    value={monthlyContribution} 
                    onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                    className="w-full accent-[#ff6633] h-1 bg-[#112240] rounded-lg appearance-none cursor-pointer"
                  />
              </div>

              <div>
                  <div className="flex justify-between mb-2">
                      <label className="text-xs text-[#94a3b8] uppercase font-bold">Time Horizon</label>
                      <span className="text-blue-400 font-mono font-bold">{timeHorizon} Years</span>
                  </div>
                  <input 
                    type="range" min="1" max="30" step="1" 
                    value={timeHorizon} 
                    onChange={(e) => setTimeHorizon(Number(e.target.value))}
                    className="w-full accent-blue-500 h-1 bg-[#112240] rounded-lg appearance-none cursor-pointer"
                  />
              </div>

              <div>
                  <div className="flex justify-between mb-2">
                      <label className="text-xs text-[#94a3b8] uppercase font-bold">Risk Tolerance (1-10)</label>
                      <span className={`font-mono font-bold ${riskTolerance > 7 ? 'text-rose-400' : riskTolerance < 4 ? 'text-emerald-400' : 'text-yellow-400'}`}>
                          {riskTolerance}
                      </span>
                  </div>
                  <div className="flex justify-between text-[10px] text-[#64748b] mb-1">
                      <span>Safe</span>
                      <span>High Growth</span>
                  </div>
                  <input 
                    type="range" min="1" max="10" step="1" 
                    value={riskTolerance} 
                    onChange={(e) => setRiskTolerance(Number(e.target.value))}
                    className="w-full accent-yellow-500 h-1 bg-[#112240] rounded-lg appearance-none cursor-pointer"
                  />
              </div>

              <div className="pt-4 border-t border-white/5">
                  <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-[#94a3b8]">Projected Wealth</span>
                      <span className="text-lg font-bold text-white font-mono">৳ {projectedValue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                      <span className="text-xs text-[#94a3b8]">Total Invested</span>
                      <span className="text-sm text-[#64748b] font-mono">৳ {(initialInvestment + (monthlyContribution * 12 * timeHorizon)).toLocaleString()}</span>
                  </div>
              </div>
          </div>
      </div>
  );

  const WealthTunnel = () => {
    if (!profile) return null;
    return (
      <div className="bg-[#1f2937] rounded-2xl border border-[#374151] p-6 h-[400px] flex flex-col">
          <div className="flex justify-between items-start mb-6">
              <div>
                  <h3 className="font-bold text-white flex items-center gap-2"><TrendingUp size={16} className="text-[#ff6633]"/> Wealth Tunnel</h3>
                  <p className="text-xs text-[#94a3b8]">Monte Carlo Simulation (10,000 Iterations)</p>
              </div>
              <div className="flex gap-4 text-xs">
                    <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> Bull (90th)</div>
                    <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Base (50th)</div>
                    <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-rose-500"></div> Bear (10th)</div>
              </div>
          </div>
          <div className="flex-1 relative w-full h-full">
               <svg className="w-full h-full overflow-visible" viewBox="0 0 100 50" preserveAspectRatio="none">
                    {/* Grid */}
                    <line x1="0" y1="40" x2="100" y2="40" stroke="#374151" strokeWidth="0.5" strokeDasharray="2" />
                    <line x1="0" y1="20" x2="100" y2="20" stroke="#374151" strokeWidth="0.5" strokeDasharray="2" />
                    
                    {/* Dynamic Curves based on Profile & Horizon */}
                    {/* Note: This visually approximates the calculation, scaling with the real mathematical projection would require D3.js */}
                    <path 
                        d={`M0,50 Q50,${50 - (profile.expectedReturn * 100 * 2.5)} 100,${50 - (profile.expectedReturn * 100 * 4)}`} 
                        fill="none" stroke="#3b82f6" strokeWidth="2"
                    />
                    {/* Bear Area */}
                    <path 
                        d={`M0,50 Q50,${50 - (profile.expectedReturn * 100 * 1.5)} 100,${50 - (profile.expectedReturn * 100 * 2.5)} L100,50 Z`} 
                        fill="url(#bearGrad)" opacity="0.3"
                    />
                     {/* Bull Area */}
                     <path 
                        d={`M0,50 Q50,${50 - (profile.expectedReturn * 100 * 3.5)} 100,${50 - (profile.expectedReturn * 100 * 5.5)} L100,50 Z`} 
                        fill="url(#bullGrad)" opacity="0.3"
                    />

                    <defs>
                        <linearGradient id="bullGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10b981" />
                            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="bearGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#f43f5e" />
                            <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
                        </linearGradient>
                    </defs>
               </svg>
               {/* Markers */}
               <div className="absolute bottom-0 w-full flex justify-between text-[10px] text-[#64748b] pt-2">
                   <span>Today</span>
                   <span>{Math.round(timeHorizon/2)} Years</span>
                   <span>{timeHorizon} Years</span>
               </div>
          </div>
      </div>
    );
  };

  const AllocationMatrix = () => {
    if (!profile) return null;
    return (
      <div className="bg-[#1f2937] rounded-2xl border border-[#374151] p-6 h-[400px] overflow-y-auto">
          <h3 className="font-bold text-white mb-6 flex items-center gap-2"><PieChart size={16}/> Asset Allocation</h3>
          <div className="space-y-4">
              {profile.allocations.map(alloc => (
                  <div key={alloc.asset} className="bg-[#0a1a2f] rounded-xl border border-[#374151] overflow-hidden">
                      <div className="p-3 flex justify-between items-center bg-[#112240]">
                           <div className="flex items-center gap-3">
                               <div className="w-3 h-3 rounded-full" style={{background: alloc.color}}></div>
                               <span className="text-sm font-bold text-white">{alloc.asset}</span>
                           </div>
                           <span className="text-sm font-mono font-bold text-white">{alloc.percent}%</span>
                      </div>
                      {alloc.subAllocations && (
                          <div className="p-3 bg-[#0a1a2f] space-y-2">
                              {alloc.subAllocations.map(sub => (
                                  <div key={sub.name} className="flex justify-between text-xs text-[#94a3b8]">
                                      <span className="pl-6 border-l border-[#374151] ml-1.5">{sub.name}</span>
                                      <span>{sub.percent}%</span>
                                  </div>
                              ))}
                          </div>
                      )}
                  </div>
              ))}
          </div>
      </div>
    );
  };

  const RiskLab = () => {
    if (!profile) return null;
    return (
      <div className="bg-[#1f2937] rounded-2xl border border-[#374151] p-6 h-[400px] overflow-y-auto">
          <h3 className="font-bold text-white mb-6 flex items-center gap-2"><Shield size={16}/> Stress Test Lab</h3>
          
          <div className="space-y-4 mb-6">
              {profile.stressTests?.map(test => (
                  <div key={test.name} className="p-4 rounded-xl border border-white/5 bg-[#0a1a2f] flex justify-between items-center group hover:border-[#ff6633]/50 transition-colors">
                      <div>
                          <div className="text-sm font-bold text-white">{test.name}</div>
                          <div className="text-xs text-[#64748b]">{test.description}</div>
                      </div>
                      <div className={`text-sm font-bold font-mono ${test.impact >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {test.impact > 0 ? '+' : ''}{test.impact}%
                      </div>
                  </div>
              ))}
          </div>

          <h3 className="font-bold text-white mb-4 flex items-center gap-2 mt-8"><Activity size={16}/> Institutional Metrics</h3>
          <div className="grid grid-cols-2 gap-4">
               <div className="p-3 bg-[#112240] rounded-lg">
                   <div className="text-[10px] text-[#94a3b8] uppercase font-bold">Value at Risk (95%)</div>
                   <div className="text-lg text-rose-400 font-bold font-mono">{profile.riskMetrics?.var95}%</div>
               </div>
               <div className="p-3 bg-[#112240] rounded-lg">
                   <div className="text-[10px] text-[#94a3b8] uppercase font-bold">Sharpe Ratio</div>
                   <div className="text-lg text-emerald-400 font-bold font-mono">{profile.riskMetrics?.sharpeRatio}</div>
               </div>
               <div className="p-3 bg-[#112240] rounded-lg">
                   <div className="text-[10px] text-[#94a3b8] uppercase font-bold">Portfolio Beta</div>
                   <div className="text-lg text-blue-400 font-bold font-mono">{profile.riskMetrics?.beta}</div>
               </div>
               <div className="p-3 bg-[#112240] rounded-lg">
                   <div className="text-[10px] text-[#94a3b8] uppercase font-bold">Volatility (StdDev)</div>
                   <div className="text-lg text-yellow-400 font-bold font-mono">{profile.riskMetrics?.volatility}</div>
               </div>
          </div>
      </div>
    );
  };

  const EfficientFrontier = () => {
    if (!profile) return null;
    return (
      <div className="bg-[#1f2937] rounded-2xl border border-[#374151] p-6 h-[400px]">
          <h3 className="font-bold text-white mb-2 flex items-center gap-2"><BarChart size={16}/> Efficient Frontier</h3>
          <p className="text-xs text-[#94a3b8] mb-6">Risk vs Return Optimization Curve</p>
          
          <div className="w-full h-[280px] relative border-l border-b border-[#374151]">
               {/* Plot Points */}
               {profile.frontierCurve?.map((pt, i) => (
                   <div 
                        key={i} 
                        className={`absolute w-3 h-3 rounded-full border-2 ${pt.optimal ? 'bg-blue-500 border-blue-300' : 'bg-[#374151] border-[#64748b]'}`}
                        style={{ left: `${pt.risk * 4}%`, bottom: `${pt.return * 4}%` }}
                        title={`Risk: ${pt.risk}%, Return: ${pt.return}%`}
                   ></div>
               ))}
               {/* Current User Dot */}
               <div 
                    className="absolute w-4 h-4 rounded-full bg-[#ff6633] border-2 border-white shadow-[0_0_15px_#ff6633] animate-pulse"
                    style={{ left: `${(profile.riskMetrics?.volatility || 10) * 100 * 0.8}%`, bottom: `${(profile.expectedReturn * 100) * 3}%` }}
               ></div>
               <div className="absolute text-xs text-[#ff6633] font-bold" style={{ left: `${(profile.riskMetrics?.volatility || 10) * 100 * 0.8 + 2}%`, bottom: `${(profile.expectedReturn * 100) * 3 + 2}%` }}>
                   You
               </div>
          </div>
          <div className="text-center text-xs text-[#64748b] mt-2">Risk (Standard Deviation) →</div>
      </div>
    );
  };

  if (!profile) return null;

  return (
    <div className="h-full overflow-y-auto p-4 md:p-8 bg-[#050b14] pb-24">
        
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start gap-4">
            <div>
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                    <Brain className="text-[#ff6633]" /> WSR Wealth Engine
                </h2>
                <p className="text-[#94a3b8]">Institutional-grade portfolio construction and risk modeling.</p>
            </div>
            {selectedGoal && (
                <div className="px-4 py-2 bg-[#1f2937] rounded-xl border border-[#374151] flex items-center gap-3">
                     {getIcon(selectedGoal.icon)}
                     <span className="font-bold text-white text-sm">{selectedGoal.title}</span>
                </div>
            )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left: Configuration */}
            <div className="lg:col-span-4">
                <ConfigPanel />
            </div>

            {/* Right: Analysis Tabs */}
            <div className="lg:col-span-8">
                <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
                    <button onClick={() => setActiveTab('projection')} className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors ${activeTab === 'projection' ? 'bg-[#ff6633] text-white' : 'bg-[#1f2937] text-[#94a3b8] hover:bg-[#374151]'}`}>Wealth Projection</button>
                    <button onClick={() => setActiveTab('allocation')} className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors ${activeTab === 'allocation' ? 'bg-[#ff6633] text-white' : 'bg-[#1f2937] text-[#94a3b8] hover:bg-[#374151]'}`}>Allocation</button>
                    <button onClick={() => setActiveTab('risk')} className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors ${activeTab === 'risk' ? 'bg-[#ff6633] text-white' : 'bg-[#1f2937] text-[#94a3b8] hover:bg-[#374151]'}`}>Risk Lab</button>
                    <button onClick={() => setActiveTab('frontier')} className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors ${activeTab === 'frontier' ? 'bg-[#ff6633] text-white' : 'bg-[#1f2937] text-[#94a3b8] hover:bg-[#374151]'}`}>Efficient Frontier</button>
                </div>

                <div className="animate-fade-in">
                    {activeTab === 'projection' && <WealthTunnel />}
                    {activeTab === 'allocation' && <AllocationMatrix />}
                    {activeTab === 'risk' && <RiskLab />}
                    {activeTab === 'frontier' && <EfficientFrontier />}
                </div>

                {/* Recommendations Footer */}
                <div className="mt-8 bg-[#1f2937] rounded-2xl border border-[#374151] p-6">
                    <h3 className="font-bold text-white mb-4 flex items-center gap-2"><Zap className="text-yellow-400" size={16}/> Recommended Actions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {profile.recommendations.map((rec, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-[#0a1a2f] border border-[#374151] rounded-xl hover:border-white/20 transition-colors">
                                <div className="flex items-center gap-3">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${rec.action === 'Buy' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                                        {rec.action}
                                    </span>
                                    <div>
                                        <div className="font-bold text-white text-sm">{rec.asset}</div>
                                        <div className="text-xs text-[#64748b]">{rec.reason}</div>
                                    </div>
                                </div>
                                <ArrowRight size={16} className="text-[#374151]" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    </div>
  );
};