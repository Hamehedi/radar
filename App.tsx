
import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { MarketDashboard } from './components/MarketDashboard';
import { SignalFeed } from './components/SignalFeed';
import { ChatContainer } from './components/ChatContainer';
import { Screener } from './components/Screener';
import { Reports } from './components/Reports';
import { Learn } from './components/Learn';
import { Portfolio } from './components/Portfolio';
import { CommandCenter } from './components/CommandCenter';
import { TradeModal } from './components/TradeModal';
import { Leaderboard } from './components/Leaderboard';
import { Onboarding } from './components/Onboarding';
import { RoboAdvisor } from './components/RoboAdvisor';
import { Community } from './components/Community';
import { StrategyBuilder } from './components/StrategyBuilder';
import { AssetsHub } from './components/AssetsHub';
import { ShareModal } from './components/ShareModal';
import { Settings } from './components/Settings'; // New Component
import { ViewState, Language, UserMode, UserProfile } from './types';
import { Globe, Bell } from 'lucide-react';
import { wsService } from './services/websocket';
import { userService } from './services/userService'; // New Service

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [userProfile, setUserProfile] = useState<UserProfile>(userService.getProfile());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    // Start services
    // Evolution Engine Disabled per user request
    // startEvolutionEngine();
    
    // Load Profile
    const profile = userService.getProfile();
    setUserProfile(profile);

    // Check if new user (simulated logic override by profile existence)
    const hasVisited = localStorage.getItem('wsr_visited');
    if (!hasVisited) {
       setShowOnboarding(true);
       // Ensure profile is set to beginner for onboarding flow
       const newProfile = userService.updateSettings({ userMode: 'beginner' });
       setUserProfile(newProfile);
    }
  }, []);

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    localStorage.setItem('wsr_visited', 'true');
  };

  const handleViewChange = (view: ViewState) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false); // Close mobile menu on navigation
  };

  const handleProfileUpdate = (updatedProfile: UserProfile) => {
    setUserProfile(updatedProfile);
  };

  const toggleLanguage = () => {
    const newLang = userProfile.language === 'EN' ? 'BN' : 'EN';
    const updated = userService.updateSettings({ language: newLang });
    setUserProfile(updated);
  };

  const toggleUserMode = () => {
    const newMode = userProfile.userMode === 'beginner' ? 'pro' : 'beginner';
    const updated = userService.updateSettings({ userMode: newMode });
    setUserProfile(updated);
  };

  const openTrade = () => setIsTradeModalOpen(true);
  const openShare = () => setIsShareModalOpen(true);

  return (
    <div className="w-full h-screen flex overflow-hidden font-sans text-slate-200">
      
      {/* Onboarding Overlay */}
      {showOnboarding && <Onboarding onComplete={handleOnboardingComplete} />}

      {/* Notifications - Disabled */}
      {/* <EvolutionToast /> */}

      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[45] md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Trade Modal Global */}
      {isTradeModalOpen && <TradeModal onClose={() => setIsTradeModalOpen(false)} />}

      {/* Share Modal Global */}
      {isShareModalOpen && <ShareModal onClose={() => setIsShareModalOpen(false)} />}

      {/* Navigation (Handles Sidebar & Bottom Bar) */}
      <Navigation 
        currentView={currentView} 
        onViewChange={handleViewChange} 
        lang={userProfile.language} 
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpen={() => setIsMobileMenuOpen(true)}
        onOpenTrade={openTrade}
        userMode={userProfile.userMode}
        onToggleMode={toggleUserMode}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative bg-[#050b14]">
        
        {/* Ambient Lighting Background */}
        <div className="absolute inset-0 pointer-events-none z-0">
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#0f172a] rounded-full blur-[150px] opacity-60" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#ff6633] rounded-full blur-[180px] opacity-10" />
        </div>

        {/* Top Header */}
        <header className="h-16 flex-shrink-0 border-b border-white/5 flex justify-between items-center px-4 md:px-6 glass-panel z-20 relative">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold text-white tracking-tight flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full shadow-[0_0_10px] ${wsService.getStatus() === 'LIVE' ? 'bg-emerald-500 shadow-emerald-500' : 'bg-[#ff6633] shadow-[#ff6633]'}`}></span>
                  <span className="truncate max-w-[150px] md:max-w-none">
                    {currentView === 'analyst' ? 'MetaBrain Terminal' : currentView.charAt(0).toUpperCase() + currentView.slice(1).replace('-', ' ')}
                  </span>
              </h2>
            </div>

            <div className="flex items-center gap-2 md:gap-4">
                <div className="hidden md:block text-xs text-[#94a3b8]">
                  Welcome, <span className="text-white font-bold">{userProfile.name}</span>
                </div>
                <button className="relative p-2 text-[#94a3b8] hover:text-white transition-colors">
                    <Bell size={18} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border border-[#050b14]"></span>
                </button>
                <div className="h-6 w-[1px] bg-white/10"></div>
                <button 
                    onClick={toggleLanguage}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-[#ff6633]/50 hover:bg-white/10 transition-all group"
                >
                    <Globe size={14} className="text-[#94a3b8] group-hover:text-white" />
                    <span className="text-xs font-bold text-white tracking-wide">{userProfile.language}</span>
                </button>
            </div>
        </header>

        {/* Viewport */}
        <div className="flex-1 overflow-hidden relative z-10">
            {/* Dashboard and Markets now use same component but different prop and pass layout preferences */}
            {currentView === 'dashboard' && <MarketDashboard lang={userProfile.language} onOpenTrade={openTrade} userMode={userProfile.userMode} currentView={currentView} layout={userProfile.layout} />}
            {currentView === 'markets' && <MarketDashboard lang={userProfile.language} onOpenTrade={openTrade} userMode={userProfile.userMode} currentView={currentView} layout={userProfile.layout} />}
            
            {currentView === 'portfolio' && <Portfolio />}
            {currentView === 'signals' && <SignalFeed lang={userProfile.language} onOpenTrade={openTrade} onOpenShare={openShare} />}
            {currentView === 'screener' && <Screener />}
            {currentView === 'analyst' && <ChatContainer />}
            {currentView === 'reports' && <Reports />}
            {currentView === 'learn' && <Learn />}
            {currentView === 'leaderboard' && <Leaderboard />}
            {currentView === 'command' && <CommandCenter />}
            {currentView === 'robo' && <RoboAdvisor />} 
            {currentView === 'community' && <Community />}
            {currentView === 'assets' && <AssetsHub />}
            {currentView === 'strategy' && <StrategyBuilder />}
            
            {currentView === 'settings' && (
                <Settings onProfileUpdate={handleProfileUpdate} />
            )}
        </div>
      </div>
    </div>
  );
};

export default App;