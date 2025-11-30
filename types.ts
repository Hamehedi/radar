

export interface Attachment {
  mimeType: string;
  data: string; // Base64 string
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  attachments?: Attachment[];
  timestamp: number;
  isError?: boolean;
}

export interface MarketTicker {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  sector?: string;
  assetClass?: AssetClass;
}

export type AssetClass = 'Stock' | 'Crypto' | 'Gold' | 'Bond' | 'Forex';

export interface AssetMetric {
  id: string;
  symbol: string;
  name: string;
  price: string;
  change: string;
  type: AssetClass;
  chartData?: number[];
}

export interface Signal {
  id: string;
  symbol: string;
  type: 'bullish' | 'bearish' | 'neutral';
  strategy: string;
  algoVersion: string; // New: Tracks self-evolution version
  confidence: number;
  entry: number;
  stop: number;
  tp: number;
  timestamp: string;
  timeframe: string;
  notes: string;
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  time: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  url?: string;
}

export interface ReportItem {
  id: string;
  title: string;
  date: string;
  type: 'Daily' | 'Weekly' | 'Special';
  summary: string;
}

export interface ScreenerRow {
  symbol: string;
  ltp: number;
  change: number;
  pe: number;
  rsi: number;
  volume: string;
  sector: string;
  aiForecast?: 'Up' | 'Down' | 'Flat';
}

export interface PortfolioPosition {
  symbol: string;
  shares: number;
  avgCost: number;
  currentPrice: number;
  totalValue: number;
  gainLoss: number;
  gainLossPercent: number;
  assetClass?: AssetClass;
}

export interface PortfolioSummary {
  totalEquity: number;
  cashBalance: number;
  dailyPL: number;
  dailyPLPercent: number;
  totalPL: number;
  totalPLPercent: number;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  agent: 'Scraper' | 'SignalAgent' | 'ForecastAgent' | 'RiskAgent' | 'ContentAgent' | 'MetaBrain' | 'EvolutionEngine';
  action: string;
  status: 'success' | 'processing' | 'error';
}

export interface SocialPost {
  id: string;
  platform: 'Facebook' | 'Twitter' | 'LinkedIn' | 'RSS';
  content: string;
  generatedAt: string;
  status: 'Published' | 'Draft' | 'Scheduled';
  likes?: number;
}

export interface Candle {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface WhaleTransaction {
  id: string;
  symbol: string;
  type: 'Buy' | 'Sell';
  price: number;
  quantity: number;
  value: number; // in Millions
  time: string;
}

export interface EvolutionEvent {
  id: string;
  timestamp: number;
  type: 'OPTIMIZATION' | 'DEPRECATION' | 'GENERATION';
  message: string;
  metric: string;
  improvement: number; // Percentage
}

export interface NeuralMetric {
  epoch: number;
  loss: number; // Should decrease
  accuracy: number; // Should increase
}

export interface OrderBookRow {
    price: number;
    vol: number;
    total: number;
}

export interface SectorNode {
    name: string;
    value: number;
    change: number;
    color: string;
}

export interface RoboGoal {
  id: string;
  title: string;
  icon: string;
  description: string;
}

export interface ProjectionPoint {
  year: number;
  pessimistic: number;
  expected: number;
  optimistic: number;
}

export interface RiskMetrics {
  var95: number; // Value at Risk
  sharpeRatio: number;
  maxDrawdown: number;
  beta: number;
  volatility: number;
}

export interface StressScenario {
    name: string;
    impact: number;
    description: string;
}

export interface EfficientFrontierPoint {
    risk: number;
    return: number;
    optimal: boolean;
}

export interface FactorScore {
  name: string;
  score: number;
  trend: 'up' | 'down' | 'flat';
}

export interface RoboProfile {
  id: string;
  name: string;
  riskScore: number; // 1-10
  description: string;
  expectedReturn: number; // Annual
  allocations: {
    asset: string;
    percent: number;
    color: string;
    subAllocations?: { name: string; percent: number }[]; // Drill down
  }[];
  recommendations: {
    asset: string;
    action: 'Buy' | 'Sell' | 'Hold';
    reason: string;
  }[];
  riskMetrics?: RiskMetrics;
  projection?: ProjectionPoint[];
  stressTests?: StressScenario[];
  frontierCurve?: EfficientFrontierPoint[];
}

export interface CommunityPost {
    id: string;
    user: string;
    avatar: string;
    text: string;
    tag: string;
    sentiment: 'Bullish' | 'Bearish';
    likes: number;
    comments: number;
    time: string;
}

export type ViewState = 'dashboard' | 'markets' | 'portfolio' | 'signals' | 'screener' | 'analyst' | 'reports' | 'learn' | 'settings' | 'command' | 'community' | 'leaderboard' | 'robo' | 'assets' | 'strategy';

export type Language = 'EN' | 'BN';

export type UserMode = 'beginner' | 'pro';

export interface Translation {
  [key: string]: {
    EN: string;
    BN: string;
  }
}

export interface ShareConfig {
    symbol: string;
    price: number;
    change: number;
    type: 'Signal' | 'Trade' | 'PnL';
    summary: string;
}

export interface Strategy {
    id: string;
    name: string;
    rules: {
        indicator: string;
        operator: '>' | '<' | '=' | 'crosses';
        value: number | string;
    }[];
    performance?: {
        winRate: number;
        return: number;
    };
}

// User Profile & Settings
export interface DashboardLayout {
  showTicker: boolean;
  showNews: boolean;
  showGainers: boolean;
  showSectorMap: boolean;
  showFactors: boolean;
}

export interface TradingPreferences {
  defaultQuantity: number;
  autoConfirmOrders: boolean;
  defaultTimeframe: '1D' | '1W' | '1M';
}

export interface UserProfile {
  id: string;
  name: string;
  email?: string;
  language: Language;
  userMode: UserMode;
  layout: DashboardLayout;
  tradingPreferences: TradingPreferences;
}