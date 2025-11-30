
import React, { useState, useEffect } from 'react';
import { UserProfile, DashboardLayout, TradingPreferences } from '../types';
import { userService } from '../services/userService';
import { Save, User, Layout, Activity, Monitor, Globe, RefreshCcw, Bell } from 'lucide-react';

interface SettingsProps {
  onProfileUpdate: (profile: UserProfile) => void;
}

export const Settings: React.FC<SettingsProps> = ({ onProfileUpdate }) => {
  const [profile, setProfile] = useState<UserProfile>(userService.getProfile());
  const [activeTab, setActiveTab] = useState<'general' | 'dashboard' | 'trading'>('general');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    userService.saveProfile(profile);
    onProfileUpdate(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateLayout = (key: keyof DashboardLayout, value: boolean) => {
    setProfile(prev => ({
      ...prev,
      layout: { ...prev.layout, [key]: value }
    }));
  };

  const updateTrading = (key: keyof TradingPreferences, value: any) => {
    setProfile(prev => ({
      ...prev,
      tradingPreferences: { ...prev.tradingPreferences, [key]: value }
    }));
  };

  return (
    <div className="p-4 md:p-8 h-full overflow-y-auto bg-[#050b14] pb-24 text-slate-200">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
              <SettingsIcon size={32} className="text-[#ff6633]" /> System Configuration
            </h2>
            <p className="text-[#94a3b8]">Customize your terminal experience.</p>
          </div>
          <button 
            onClick={handleSave}
            className="px-6 py-3 bg-[#ff6633] hover:bg-[#e65c2e] text-white font-bold rounded-xl shadow-lg shadow-orange-900/20 flex items-center gap-2 transition-all active:scale-95"
          >
            {saved ? <span className="text-white">Saved!</span> : <><Save size={18} /> Save Changes</>}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          
          {/* Sidebar */}
          <div className="md:col-span-1 space-y-2">
            <button 
              onClick={() => setActiveTab('general')}
              className={`w-full text-left px-4 py-3 rounded-xl font-medium flex items-center gap-3 transition-colors ${activeTab === 'general' ? 'bg-[#1f2937] text-white border border-[#374151]' : 'text-[#94a3b8] hover:bg-[#111]'}`}
            >
              <User size={18} /> General
            </button>
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`w-full text-left px-4 py-3 rounded-xl font-medium flex items-center gap-3 transition-colors ${activeTab === 'dashboard' ? 'bg-[#1f2937] text-white border border-[#374151]' : 'text-[#94a3b8] hover:bg-[#111]'}`}
            >
              <Layout size={18} /> Dashboard Layout
            </button>
            <button 
              onClick={() => setActiveTab('trading')}
              className={`w-full text-left px-4 py-3 rounded-xl font-medium flex items-center gap-3 transition-colors ${activeTab === 'trading' ? 'bg-[#1f2937] text-white border border-[#374151]' : 'text-[#94a3b8] hover:bg-[#111]'}`}
            >
              <Activity size={18} /> Trading Config
            </button>
          </div>

          {/* Content Area */}
          <div className="md:col-span-3 bg-[#1f2937] rounded-2xl border border-[#374151] p-6 md:p-8">
            
            {activeTab === 'general' && (
              <div className="space-y-6 animate-fade-in">
                <h3 className="text-xl font-bold text-white mb-6 border-b border-white/5 pb-2">Profile & Interface</h3>
                
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-[#94a3b8] uppercase mb-2">Display Name</label>
                    <input 
                      type="text" 
                      value={profile.name} 
                      onChange={(e) => setProfile({...profile, name: e.target.value})}
                      className="w-full bg-[#0a1a2f] border border-[#374151] rounded-lg px-4 py-3 text-white focus:border-[#ff6633] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#94a3b8] uppercase mb-2">Language</label>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => setProfile({...profile, language: 'EN'})}
                        className={`flex-1 py-3 rounded-lg border flex items-center justify-center gap-2 font-bold ${profile.language === 'EN' ? 'bg-[#ff6633]/10 border-[#ff6633] text-white' : 'bg-[#0a1a2f] border-[#374151] text-[#64748b]'}`}
                      >
                        <Globe size={16} /> English
                      </button>
                      <button 
                        onClick={() => setProfile({...profile, language: 'BN'})}
                        className={`flex-1 py-3 rounded-lg border flex items-center justify-center gap-2 font-bold ${profile.language === 'BN' ? 'bg-[#ff6633]/10 border-[#ff6633] text-white' : 'bg-[#0a1a2f] border-[#374151] text-[#64748b]'}`}
                      >
                        <Globe size={16} /> Bengali
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#94a3b8] uppercase mb-2">Default User Mode</label>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => setProfile({...profile, userMode: 'beginner'})}
                        className={`flex-1 py-3 rounded-lg border flex items-center justify-center gap-2 font-bold ${profile.userMode === 'beginner' ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' : 'bg-[#0a1a2f] border-[#374151] text-[#64748b]'}`}
                      >
                        Beginner (Lite)
                      </button>
                      <button 
                        onClick={() => setProfile({...profile, userMode: 'pro'})}
                        className={`flex-1 py-3 rounded-lg border flex items-center justify-center gap-2 font-bold ${profile.userMode === 'pro' ? 'bg-[#ff6633]/10 border-[#ff6633] text-white' : 'bg-[#0a1a2f] border-[#374151] text-[#64748b]'}`}
                      >
                        Professional (Terminal)
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'dashboard' && (
              <div className="space-y-6 animate-fade-in">
                <h3 className="text-xl font-bold text-white mb-6 border-b border-white/5 pb-2">Home Dashboard Widgets</h3>
                <p className="text-sm text-[#94a3b8] mb-4">Toggle visibility of components on the "Home" overview tab.</p>

                <div className="space-y-4">
                  {[
                    { key: 'showTicker', label: 'Live Index Ticker (Top)', icon: Activity },
                    { key: 'showNews', label: 'Market News Feed', icon: Bell },
                    { key: 'showGainers', label: 'Top Gainers List', icon: TrendingUpIcon },
                    { key: 'showSectorMap', label: 'Sector Treemap', icon: Monitor },
                    { key: 'showFactors', label: 'Institutional Factor Analysis', icon: BarChartIcon },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-4 bg-[#0a1a2f] rounded-xl border border-[#374151]">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-[#1f2937] rounded-lg text-[#94a3b8]">
                          <item.icon size={20} />
                        </div>
                        <span className="font-medium text-white">{item.label}</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="sr-only peer"
                          checked={profile.layout[item.key as keyof DashboardLayout]}
                          onChange={(e) => updateLayout(item.key as keyof DashboardLayout, e.target.checked)}
                        />
                        <div className="w-11 h-6 bg-[#374151] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#ff6633]"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'trading' && (
              <div className="space-y-6 animate-fade-in">
                <h3 className="text-xl font-bold text-white mb-6 border-b border-white/5 pb-2">Paper Trading Preferences</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-[#94a3b8] uppercase mb-2">Default Order Quantity</label>
                    <input 
                      type="number" 
                      value={profile.tradingPreferences.defaultQuantity} 
                      onChange={(e) => updateTrading('defaultQuantity', parseInt(e.target.value))}
                      className="w-full bg-[#0a1a2f] border border-[#374151] rounded-lg px-4 py-3 text-white focus:border-[#ff6633] focus:outline-none font-mono"
                    />
                    <p className="text-xs text-[#64748b] mt-2">Default lot size pre-filled in the Buy/Sell ticket.</p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#94a3b8] uppercase mb-2">Default Chart Timeframe</label>
                    <select 
                      value={profile.tradingPreferences.defaultTimeframe}
                      onChange={(e) => updateTrading('defaultTimeframe', e.target.value)}
                      className="w-full bg-[#0a1a2f] border border-[#374151] rounded-lg px-4 py-3 text-white focus:border-[#ff6633] focus:outline-none"
                    >
                      <option value="1D">Daily (1D)</option>
                      <option value="1W">Weekly (1W)</option>
                      <option value="1M">Monthly (1M)</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-[#0a1a2f] rounded-xl border border-[#374151]">
                      <div>
                        <div className="font-medium text-white">Auto-Confirm Orders</div>
                        <div className="text-xs text-[#64748b]">Skip confirmation dialog for faster execution (Risky).</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="sr-only peer"
                          checked={profile.tradingPreferences.autoConfirmOrders}
                          onChange={(e) => updateTrading('autoConfirmOrders', e.target.checked)}
                        />
                        <div className="w-11 h-6 bg-[#374151] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rose-500"></div>
                      </label>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

// Icon components for Settings usage
const SettingsIcon = ({ size, className }: { size: number, className?: string }) => (
  <Settings size={size} className={className} />
);
const TrendingUpIcon = ({ size }: { size: number }) => <Activity size={size} />;
const BarChartIcon = ({ size }: { size: number }) => <Activity size={size} />; // Reuse for factors
