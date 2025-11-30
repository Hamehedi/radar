
import React from 'react';
import { LayoutDashboard, Activity, MessageSquareText, FileText, BarChart2, BookOpen, Settings, PieChart, Briefcase, Cpu, LogOut, X, Home, PlusCircle, Menu, Trophy, Layers, Bot, Users, Globe, Network } from 'lucide-react';
import { ViewState, Language, UserMode } from '../types';
import { t } from '../services/localization';

interface NavigationProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  onOpenTrade: () => void;
  userMode: UserMode;
  onToggleMode: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, onViewChange, lang, isOpen, onClose, onOpen, onOpenTrade, userMode, onToggleMode }) => {
  const navItems = [
    { id: 'dashboard', label: t('nav.dashboard', lang), icon: LayoutDashboard },
    { id: 'markets', label: t('nav.markets', lang), icon: BarChart2 },
    { id: 'portfolio', label: t('nav.portfolio', lang), icon: Briefcase },
    { id: 'leaderboard', label: t('nav.leaderboard', lang), icon: Trophy },
    { id: 'signals', label: t('nav.signals', lang), icon: Activity },
    { id: 'robo', label: 'Robo Advisor', icon: Bot },
    { id: 'assets', label: 'Global Assets', icon: Globe }, // Added
    { id: 'community', label: t('nav.community', lang), icon: Users },
    { id: 'strategy', label: 'Algo Builder', icon: Layers }, // Added
    { id: 'screener', label: t('nav.screener', lang), icon: PieChart },
    { id: 'analyst', label: t('nav.analyst', lang), icon: MessageSquareText },
    { id: 'reports', label: t('nav.reports', lang), icon: FileText },
    { id: 'learn', label: t('nav.learn', lang), icon: BookOpen },
  ];

  // Mobile Bottom Tab Items
  const mobileTabs = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'markets', label: 'Markets', icon: BarChart2 },
    { id: 'trade-fab', label: 'Trade', icon: PlusCircle }, // Special FAB
    { id: 'signals', label: 'Signals', icon: Activity },
    { id: 'menu', label: 'Menu', icon: Menu }, // Triggers drawer
  ];

  return (
    <>
      {/* DESKTOP SIDEBAR & MOBILE DRAWER */}
      <nav className={`
          fixed inset-y-0 left-0 z-[60] w-72 bg-[#080e1a] border-r border-white/5 flex-col h-full shadow-[4px_0_24px_rgba(0,0,0,0.4)]
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:translate-x-0 md:static md:flex
      `}>
        {/* Mobile Close Button */}
        <div className="md:hidden absolute top-4 right-4 z-50">
            <button onClick={onClose} className="p-2 text-[#94a3b8] hover:text-white bg-white/5 rounded-full">
                <X size={20} />
            </button>
        </div>

        {/* Brand Section */}
        <div className="h-20 flex-shrink-0 flex items-center justify-between px-6 bg-gradient-to-b from-[#0f1623] to-transparent">
          <div className="flex items-center gap-3">
            <div className="relative group cursor-pointer" onClick={() => onViewChange('dashboard')}>
              <div className="w-10 h-10 rounded-xl border border-[#ff6633]/30 flex items-center justify-center bg-[#ff6633]/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#ff6633]/20 to-transparent"></div>
                <div className="w-3 h-3 bg-[#ff6633] rounded-full shadow-[0_0_15px_#ff6633]"></div>
              </div>
              <div className="absolute inset-0 rounded-xl border border-[#ff6633] animate-radar pointer-events-none"></div>
            </div>
            <div>
              <h1 className="text-white font-extrabold tracking-tight text-base leading-none">WALL STREET</h1>
              <h2 className="text-[#ff6633] text-[10px] font-bold tracking-[0.25em] leading-none mt-1.5 uppercase">Radar BD</h2>
            </div>
          </div>
        </div>

        {/* User Mode Toggle (Beginner / Pro) - High Visibility */}
        <div className="px-4 py-2" id="mode-toggle">
            <div className="bg-[#1f2937] p-1 rounded-lg flex border border-white/5">
                <button 
                    onClick={() => userMode === 'pro' && onToggleMode()}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-bold transition-all ${userMode === 'beginner' ? 'bg-emerald-600 text-white shadow-lg' : 'text-[#64748b] hover:text-white'}`}
                >
                    <BookOpen size={12} /> Lite
                </button>
                <button 
                    onClick={() => userMode === 'beginner' && onToggleMode()}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-bold transition-all ${userMode === 'pro' ? 'bg-[#ff6633] text-white shadow-lg' : 'text-[#64748b] hover:text-white'}`}
                >
                    <Layers size={12} /> Pro
                </button>
            </div>
        </div>

        {/* Scrollable Menu */}
        <div className="flex-1 py-4 px-4 space-y-1 overflow-y-auto scrollbar-hide">
          <div className="text-[10px] uppercase text-[#475569] font-bold px-3 mb-3 tracking-widest">Platform</div>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id as ViewState)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-300 group relative overflow-hidden ${
                currentView === item.id
                  ? 'bg-[#ff6633] text-white shadow-[0_8px_20px_-6px_rgba(255,102,51,0.4)]'
                  : 'text-[#94a3b8] hover:bg-white/5 hover:text-white'
              }`}
            >
              {currentView === item.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent pointer-events-none"></div>
              )}
              <item.icon size={18} className={`${currentView === item.id ? 'text-white' : 'text-[#64748b] group-hover:text-white transition-colors'}`} />
              <span className="relative z-10">{item.label}</span>
              {currentView === item.id && (
                  <div className="absolute right-3 w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
              )}
            </button>
          ))}
        </div>

        {/* User Footer */}
        <div className="p-4 mx-4 mb-4 rounded-2xl bg-gradient-to-br from-[#0f1623] to-[#050b14] border border-white/5 shadow-xl flex-shrink-0">
          <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#ff6633] to-rose-600 p-[1px]">
                  <div className="w-full h-full bg-[#0a1a2f] rounded-[7px] flex items-center justify-center">
                      <span className="font-bold text-white text-xs">PR</span>
                  </div>
              </div>
              <div className="flex-1 overflow-hidden">
                  <div className="text-sm text-white font-bold truncate">Pro Member</div>
                  <div className="text-[10px] text-emerald-500 font-mono flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      Connected
                  </div>
              </div>
              <button onClick={() => onViewChange('settings')} className="text-[#475569] hover:text-white transition-colors">
                  <Settings size={16} />
              </button>
          </div>
          <button className="w-full py-2 flex items-center justify-center gap-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-medium text-[#94a3b8] hover:text-white transition-all">
              <LogOut size={12} /> Sign Out
          </button>
        </div>
      </nav>

      {/* MOBILE BOTTOM NAVIGATION */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-[#080e1a]/95 backdrop-blur-xl border-t border-white/10 z-50 px-6 flex justify-between items-center pb-2 safe-area-bottom">
         {mobileTabs.map((tab) => {
             if (tab.id === 'trade-fab') {
                 return (
                    <button 
                        key={tab.id}
                        id="trade-btn-global"
                        onClick={onOpenTrade}
                        className="relative -top-6 w-14 h-14 bg-[#ff6633] rounded-full shadow-[0_8px_25px_rgba(255,102,51,0.5)] flex items-center justify-center text-white border-4 border-[#050b14] active:scale-95 transition-transform"
                    >
                        <PlusCircle size={24} />
                    </button>
                 )
             }
             if (tab.id === 'menu') {
                return (
                    <button 
                        key={tab.id}
                        onClick={onOpen}
                        className={`flex flex-col items-center gap-1 p-2 ${isOpen ? 'text-[#ff6633]' : 'text-[#94a3b8]'}`}
                    >
                        <tab.icon size={20} />
                        <span className="text-[10px] font-medium">{tab.label}</span>
                    </button>
                )
             }
             return (
                 <button 
                    key={tab.id}
                    onClick={() => onViewChange(tab.id as ViewState)}
                    className={`flex flex-col items-center gap-1 p-2 ${currentView === tab.id ? 'text-[#ff6633]' : 'text-[#94a3b8]'}`}
                 >
                     <tab.icon size={20} />
                     <span className="text-[10px] font-medium">{tab.label}</span>
                 </button>
             )
         })}
      </div>
    </>
  );
};