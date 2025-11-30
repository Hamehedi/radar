

import { Translation } from '../types';

export const translations: Translation = {
  // Navigation
  'nav.dashboard': { EN: 'Dashboard', BN: 'ড্যাশবোর্ড' },
  'nav.markets': { EN: 'Markets', BN: 'মার্কেট' },
  'nav.portfolio': { EN: 'Portfolio', BN: 'পোর্টফোলিও' },
  'nav.leaderboard': { EN: 'Leaderboard', BN: 'লিডারবোর্ড' },
  'nav.signals': { EN: 'Signals', BN: 'সিগন্যাল' },
  'nav.screener': { EN: 'Screener', BN: 'স্ক্রিনার' },
  'nav.analyst': { EN: 'MetaBrain Chat', BN: 'মেটাব্রেইন চ্যাট' },
  'nav.reports': { EN: 'Reports', BN: 'রিপোর্ট' },
  'nav.learn': { EN: 'Learn', BN: 'শিক্ষা' },
  'nav.command': { EN: 'Command Center', BN: 'কমান্ড সেন্টার' },
  'nav.social': { EN: 'Social Generator', BN: 'সোশ্যাল জেনারেটর' },
  'nav.community': { EN: 'Community', BN: 'কমিউনিটি' },
  
  // Dashboard
  'dash.overview': { EN: 'Market Overview', BN: 'মার্কেট ওভারভিউ' },
  'dash.indices': { EN: 'Key Indices', BN: 'প্রধান সূচক' },
  'dash.gainers': { EN: 'Top Gainers', BN: 'শীর্ষ গেইনার' },
  'dash.news': { EN: 'Market News', BN: 'মার্কেট নিউজ' },
  'dash.sector': { EN: 'Sector Performance', BN: 'সেক্টর পারফরম্যান্স' },
  
  // Whale Radar
  'whale.title': { EN: 'Whale Radar', BN: 'হোয়েল রাডার' },
  'whale.subtitle': { EN: 'Institutional Flow', BN: 'প্রাতিষ্ঠানিক প্রবাহ' },
  
  // Common
  'lbl.price': { EN: 'Price', BN: 'মূল্য' },
  'lbl.change': { EN: 'Change', BN: 'পরিবর্তন' },
  'lbl.volume': { EN: 'Volume', BN: 'ভলিউম' },
  'lbl.confidence': { EN: 'Confidence', BN: 'কনফিডেন্স' },
  'lbl.target': { EN: 'Target', BN: 'টার্গেট' },
  'lbl.stoploss': { EN: 'Stop Loss', BN: 'স্টপ লস' },
  
  // Analyst
  'ai.welcome': { EN: 'MetaBrain AI is ready.', BN: 'মেটাব্রেইন এআই প্রস্তুত।' },
  'ai.placeholder': { EN: 'Ask MetaBrain about DSE trends...', BN: 'DSE ট্রেন্ড সম্পর্কে মেটাব্রেইনকে জিজ্ঞাসা করুন...' },

  // Robo
  'robo.var': { EN: 'Value at Risk (VaR)', BN: 'ঝুঁকির মান (VaR)' },
  'robo.sharpe': { EN: 'Sharpe Ratio', BN: 'শার্প অনুপাত' },
  'robo.drawdown': { EN: 'Max Drawdown', BN: 'সর্বোচ্চ পতন' },
};

export const t = (key: string, lang: 'EN' | 'BN'): string => {
  return translations[key]?.[lang] || key;
};