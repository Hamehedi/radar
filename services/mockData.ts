

import { MarketTicker, Signal, NewsItem, ScreenerRow, ReportItem, PortfolioPosition, PortfolioSummary, SystemLog, SocialPost, Candle, WhaleTransaction, EvolutionEvent, NeuralMetric, RoboProfile, RoboGoal, FactorScore, CommunityPost } from '../types';

// Helper for dynamic dates
const getFormattedDate = (daysAgo: number = 0) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const mockIndices = [
  { name: 'DSEX', value: '6,256.40', change: '+24.50', percent: '+0.39%', status: 'up' },
  { name: 'DS30', value: '2,108.15', change: '-4.20', percent: '-0.20%', status: 'down' },
  { name: 'CSE All', value: '18,482.00', change: '+52.00', percent: '+0.28%', status: 'up' },
];

export const mockSignals: Signal[] = [
  { 
    id: 's1', symbol: 'RENATA', type: 'bullish', strategy: 'RSI Oversold + Divergence', algoVersion: 'v4.5',
    confidence: 0.88, entry: 1210.5, stop: 1185.0, tp: 1260.0, 
    timestamp: '10:42 AM', timeframe: '1H', notes: 'Volume spike confirmed reversal.' 
  },
  { 
    id: 's2', symbol: 'GP', type: 'bearish', strategy: 'SMA 50 Rejection', algoVersion: 'v3.2',
    confidence: 0.75, entry: 286.0, stop: 292.0, tp: 275.0, 
    timestamp: '11:15 AM', timeframe: '4H', notes: 'Failed to break resistance.' 
  },
  { 
    id: 's3', symbol: 'LHBL', type: 'bullish', strategy: 'Golden Cross (50/200)', algoVersion: 'v5.0-beta',
    confidence: 0.92, entry: 68.5, stop: 64.0, tp: 78.0, 
    timestamp: '09:30 AM', timeframe: '1D', notes: 'Strong institutional buying detected.' 
  },
  { 
    id: 's4', symbol: 'BEACONPHAR', type: 'neutral', strategy: 'Consolidation', algoVersion: 'v4.1',
    confidence: 0.50, entry: 245.0, stop: 0, tp: 0, 
    timestamp: '12:00 PM', timeframe: '1H', notes: 'Waiting for breakout.' 
  }
];

export const mockGainers: MarketTicker[] = [
  { symbol: 'MEGHNALIFE', price: 78.4, change: 7.1, changePercent: 9.95, volume: '1.2M' },
  { symbol: 'EMERALDOIL', price: 142.1, change: 11.2, changePercent: 8.55, volume: '850K' },
  { symbol: 'ORIONINFU', price: 415.5, change: 22.4, changePercent: 5.69, volume: '420K' },
  { symbol: 'LOVELLO', price: 82.5, change: 4.1, changePercent: 5.22, volume: '620K' },
  { symbol: 'SQURPHARMA', price: 215.4, change: 0.5, changePercent: 0.23, volume: '1.5M' }
];

export const mockNews: NewsItem[] = [
  { id: 'n1', title: 'Bangladesh Bank announces new repo rate policy', source: 'The Daily Star', time: '10 mins ago', sentiment: 'neutral' },
  { id: 'n2', title: 'Pharma sector exports grow by 12% in Q3', source: 'Financial Express', time: '1 hour ago', sentiment: 'positive' },
  { id: 'n3', title: 'Regulatory body fines two brokerages for non-compliance', source: 'Dhaka Tribune', time: '2 hours ago', sentiment: 'negative' },
];

export const mockScreener: ScreenerRow[] = [
  { symbol: 'SQURPHARMA', ltp: 215.4, change: 0.5, pe: 14.2, rsi: 45, volume: '1.5M', sector: 'Pharma', aiForecast: 'Up' },
  { symbol: 'BATBC', ltp: 518.2, change: -0.2, pe: 12.8, rsi: 38, volume: '250K', sector: 'Food & Allied', aiForecast: 'Flat' },
  { symbol: 'BRACBANK', ltp: 38.5, change: 1.2, pe: 8.5, rsi: 62, volume: '3.2M', sector: 'Bank', aiForecast: 'Up' },
  { symbol: 'LHBL', ltp: 68.5, change: 4.8, pe: 18.1, rsi: 72, volume: '5.1M', sector: 'Cement', aiForecast: 'Up' },
  { symbol: 'UNIQUEHRL', ltp: 62.1, change: -1.5, pe: 22.4, rsi: 31, volume: '120K', sector: 'Travel', aiForecast: 'Down' },
  { symbol: 'BEXIMCO', ltp: 115.6, change: 0.0, pe: 16.5, rsi: 50, volume: '12K', sector: 'Misc', aiForecast: 'Flat' },
];

export const mockReports: ReportItem[] = [
  { id: 'r1', title: 'Daily Market Brief: Pharma Leads Rally', date: getFormattedDate(0), type: 'Daily', summary: 'DSEX gained 24 points driven by strong earnings from pharmaceutical majors.' },
  { id: 'r2', title: 'Weekly Technical Outlook', date: getFormattedDate(2), type: 'Weekly', summary: 'Key support levels identified for the Banking sector. RSI divergence noted in Cement.' },
  { id: 'r3', title: 'Sector Analysis: Textile Challenges', date: getFormattedDate(4), type: 'Special', summary: 'Impact of gas price hike on textile production margins.' },
];

export const mockPortfolioSummary: PortfolioSummary = {
    totalEquity: 1254300.50,
    cashBalance: 450000.00,
    dailyPL: 15400.00,
    dailyPLPercent: 1.24,
    totalPL: 254300.50,
    totalPLPercent: 25.43
};

export const mockPortfolio: PortfolioPosition[] = [
    { symbol: 'SQURPHARMA', shares: 2500, avgCost: 205.00, currentPrice: 215.40, totalValue: 538500.00, gainLoss: 26000.00, gainLossPercent: 5.07, assetClass: 'Stock' },
    { symbol: 'BATBC', shares: 500, avgCost: 525.00, currentPrice: 518.20, totalValue: 259100.00, gainLoss: -3400.00, gainLossPercent: -1.30, assetClass: 'Stock' },
    { symbol: 'LHBL', shares: 1000, avgCost: 60.50, currentPrice: 68.50, totalValue: 68500.00, gainLoss: 8000.00, gainLossPercent: 13.22, assetClass: 'Stock' },
    { symbol: 'GOLD (10g)', shares: 2, avgCost: 105000, currentPrice: 112000, totalValue: 224000.00, gainLoss: 14000.00, gainLossPercent: 6.66, assetClass: 'Gold' },
];

export const mockLogs: SystemLog[] = [
    { id: 'l1', timestamp: '14:45:10', agent: 'EvolutionEngine', action: 'Upgraded Volatility Model to v4.6', status: 'success' },
    { id: 'l2', timestamp: '14:45:05', agent: 'MetaBrain', action: 'Approved Market Summary Report', status: 'success' },
    { id: 'l3', timestamp: '14:44:22', agent: 'ForecastAgent', action: 'Running ARIMA Model on DSEX', status: 'processing' },
    { id: 'l4', timestamp: '14:44:15', agent: 'SignalAgent', action: 'Detected Volume Spike: ORIONINFU', status: 'success' },
    { id: 'l5', timestamp: '14:40:00', agent: 'Scraper', action: 'Completed DSE Data Ingestion (350 tickers)', status: 'success' },
];

export const mockSocialPosts: SocialPost[] = [
    { id: 'p1', platform: 'Facebook', content: '🚀 MARKET UPDATE: DSEX gains +24.50 points today led by Pharma sector.\n\nTop Gainers:\n1. MEGHNALIFE (+9.9%)\n2. EMERALDOIL (+8.5%)\n\nFull report in dashboard. #DSE #StockMarket #Bangladesh', generatedAt: '2 mins ago', status: 'Draft', likes: 0 },
    { id: 'p2', platform: 'Twitter', content: '$LHBL showing a Golden Cross on the daily chart. Institutional volume rising. Watch 68.5 level. NOT FINANCIAL ADVICE. #WSRBD #TechnicalAnalysis', generatedAt: '15 mins ago', status: 'Published', likes: 12 },
    { id: 'p3', platform: 'RSS', content: `<item><title>Daily Market Brief - ${getFormattedDate(0)}</title><description>Pharma sector rally pushes index higher...</description></item>`, generatedAt: '1 hour ago', status: 'Published' }
];

// Generate synthetic candles for charts
const generateCandles = (count: number, startPrice: number) => {
    let price = startPrice;
    const candles: Candle[] = [];
    for (let i = 0; i < count; i++) {
        const volatility = price * 0.015;
        const change = (Math.random() - 0.45) * volatility; // slight upward bias
        const open = price;
        const close = price + change;
        const high = Math.max(open, close) + Math.random() * (volatility * 0.5);
        const low = Math.min(open, close) - Math.random() * (volatility * 0.5);
        const volume = Math.floor(Math.random() * 500000) + 50000;
        
        candles.push({
            time: `${10 + Math.floor(i/4)}:${(i%4)*15 === 0 ? '00' : (i%4)*15}`,
            open, high, low, close, volume
        });
        price = close;
    }
    return candles;
};

export const mockCandles = generateCandles(40, 6240);

export const mockWhaleTrades: WhaleTransaction[] = [
    { id: 'w1', symbol: 'BEXIMCO', type: 'Buy', price: 115.6, quantity: 50000, value: 5.7, time: '14:30' },
    { id: 'w2', symbol: 'GP', type: 'Sell', price: 286.0, quantity: 15000, value: 4.2, time: '14:28' },
    { id: 'w3', symbol: 'BRACBANK', type: 'Buy', price: 38.5, quantity: 200000, value: 7.7, time: '14:15' },
    { id: 'w4', symbol: 'LHBL', type: 'Buy', price: 68.5, quantity: 85000, value: 5.8, time: '13:55' },
    { id: 'w5', symbol: 'BATBC', type: 'Sell', price: 518.2, quantity: 2000, value: 1.0, time: '13:42' },
];

export const mockEvolutionLog: EvolutionEvent[] = [
  { id: 'e1', timestamp: Date.now() - 3600000, type: 'OPTIMIZATION', message: 'Adjusted RSI Oversold threshold to 28 for Pharma Sector', metric: 'Accuracy', improvement: 0.4 },
  { id: 'e2', timestamp: Date.now() - 7200000, type: 'GENERATION', message: 'Spawned new Breakout Strategy: "Volume-Weighted MACD"', metric: 'Win Rate', improvement: 1.2 },
  { id: 'e3', timestamp: Date.now() - 12000000, type: 'DEPRECATION', message: 'Retired "Simple MA Crossover v2.1" due to lag', metric: 'Latency', improvement: 5.0 },
];

export const mockNeuralMetrics: NeuralMetric[] = [
  { epoch: 1, loss: 0.45, accuracy: 0.65 },
  { epoch: 2, loss: 0.42, accuracy: 0.68 },
  { epoch: 3, loss: 0.38, accuracy: 0.71 },
  { epoch: 4, loss: 0.35, accuracy: 0.74 },
  { epoch: 5, loss: 0.31, accuracy: 0.79 },
  { epoch: 6, loss: 0.28, accuracy: 0.82 },
];

export const mockLeaderboard = [
  { id: 'u1', username: 'CryptoKing_BD', return: 24.5, profit: 152000, winRate: 68, avatar: '👑' },
  { id: 'u2', username: 'DhakaBull', return: 18.2, profit: 89000, winRate: 62, avatar: '🐂' },
  { id: 'u3', username: 'TradeMaster', return: 15.8, profit: 76500, winRate: 59, avatar: '📈' },
  { id: 'u4', username: 'StockSniper', return: 12.1, profit: 45000, winRate: 55, avatar: '🎯' },
  { id: 'u5', username: 'HODLer_Pro', return: 8.5, profit: 32000, winRate: 51, avatar: '💎' },
];

export const mockGoals: RoboGoal[] = [
  { id: 'g1', title: 'Retirement Wealth', icon: 'PalmTree', description: 'Long-term growth to secure your future.' },
  { id: 'g2', title: 'Buy a House', icon: 'Home', description: 'Medium-term accumulation for a down payment.' },
  { id: 'g3', title: 'Passive Income', icon: 'Banknote', description: 'Focus on dividends and interest yielding assets.' },
  { id: 'g4', title: 'Aggressive Growth', icon: 'Rocket', description: 'Maximum capital appreciation, higher risk.' },
];

export const mockFactors: FactorScore[] = [
  { name: 'Value', score: 78, trend: 'up' },
  { name: 'Growth', score: 45, trend: 'down' },
  { name: 'Momentum', score: 62, trend: 'up' },
  { name: 'Quality', score: 85, trend: 'flat' },
  { name: 'Volatility', score: 30, trend: 'down' },
];

export const roboProfiles: Record<string, RoboProfile> = {
  'aggressive': {
    id: 'p1', name: 'Aggressive Growth', riskScore: 9, description: 'Maximum capital appreciation. High volatility tolerance.',
    expectedReturn: 0.14,
    allocations: [
      { asset: 'Blue Chip Stocks (DSE)', percent: 50, color: '#10b981', subAllocations: [{name: 'Pharma', percent: 20}, {name: 'Banks', percent: 15}, {name: 'Telco', percent: 15}] },
      { asset: 'Small Cap Growth', percent: 25, color: '#f59e0b', subAllocations: [{name: 'IT', percent: 15}, {name: 'Textile', percent: 10}] },
      { asset: 'Crypto (BTC/ETH)', percent: 15, color: '#8b5cf6', subAllocations: [{name: 'Bitcoin', percent: 10}, {name: 'Ethereum', percent: 5}] },
      { asset: 'Gold', percent: 5, color: '#eab308' },
      { asset: 'Cash', percent: 5, color: '#64748b' }
    ],
    recommendations: [
      { asset: 'SQURPHARMA', action: 'Buy', reason: 'Strong growth potential in Pharma sector.' },
      { asset: 'BTC', action: 'Buy', reason: 'High upside exposure.' },
      { asset: 'Bonds', action: 'Sell', reason: 'Reallocate to equity.' }
    ],
    riskMetrics: {
        var95: -15.2,
        sharpeRatio: 1.8,
        maxDrawdown: -22.5,
        beta: 1.3,
        volatility: 0.18
    },
    projection: [
        { year: 1, pessimistic: 105, expected: 112, optimistic: 125 },
        { year: 5, pessimistic: 120, expected: 160, optimistic: 210 },
        { year: 10, pessimistic: 145, expected: 240, optimistic: 380 },
        { year: 15, pessimistic: 170, expected: 350, optimistic: 620 },
        { year: 20, pessimistic: 200, expected: 510, optimistic: 950 },
    ],
    stressTests: [
        { name: '2010 Dhaka Crash', impact: -28, description: 'Repeat of the historic 2010 liquidity crisis' },
        { name: 'Currency Devaluation (10%)', impact: 5, description: 'Positive impact due to USD exposure' },
        { name: 'Global Recession', impact: -18, description: 'Export slowdown affects textiles' }
    ],
    frontierCurve: [
        { risk: 2, return: 4, optimal: false },
        { risk: 5, return: 7, optimal: true },
        { risk: 10, return: 12, optimal: true },
        { risk: 15, return: 16, optimal: true },
        { risk: 20, return: 18, optimal: false }, // Diminishing returns
        { risk: 18, return: 14, optimal: true } // Point representing this profile
    ]
  },
  'balanced': {
    id: 'p2', name: 'Balanced Wealth', riskScore: 5, description: 'Steady growth with downside protection.',
    expectedReturn: 0.10,
    allocations: [
      { asset: 'Blue Chip Stocks (DSE)', percent: 40, color: '#10b981' },
      { asset: 'Govt Bonds / Sanchaypatra', percent: 30, color: '#3b82f6' },
      { asset: 'Gold', percent: 15, color: '#eab308' },
      { asset: 'Real Estate / REITs', percent: 10, color: '#f43f5e' },
      { asset: 'Cash', percent: 5, color: '#64748b' }
    ],
    recommendations: [
      { asset: 'BATBC', action: 'Hold', reason: 'Consistent dividend payer.' },
      { asset: 'Gold', action: 'Buy', reason: 'Inflation hedge required.' }
    ],
    riskMetrics: {
        var95: -8.5,
        sharpeRatio: 2.1,
        maxDrawdown: -12.0,
        beta: 0.8,
        volatility: 0.12
    },
    projection: [
        { year: 1, pessimistic: 102, expected: 108, optimistic: 115 },
        { year: 5, pessimistic: 115, expected: 140, optimistic: 170 },
        { year: 10, pessimistic: 135, expected: 190, optimistic: 260 },
        { year: 15, pessimistic: 155, expected: 250, optimistic: 380 },
        { year: 20, pessimistic: 180, expected: 330, optimistic: 550 },
    ],
    stressTests: [
        { name: '2010 Dhaka Crash', impact: -15, description: 'Repeat of the historic 2010 liquidity crisis' },
        { name: 'Inflation Spike (10%)', impact: -2, description: 'Gold hedge mitigates damage' },
        { name: 'Interest Rate Hike', impact: -5, description: 'Bond values decrease' }
    ],
    frontierCurve: [
        { risk: 5, return: 7, optimal: true },
        { risk: 8, return: 9, optimal: true },
        { risk: 12, return: 10, optimal: true }
    ]
  },
  'conservative': {
    id: 'p3', name: 'Capital Preservation', riskScore: 2, description: 'Safety first. Income generation focus.',
    expectedReturn: 0.08,
    allocations: [
      { asset: 'Govt Bonds / Sanchaypatra', percent: 60, color: '#3b82f6' },
      { asset: 'Blue Chip Stocks (DSE)', percent: 20, color: '#10b981' },
      { asset: 'Gold', percent: 10, color: '#eab308' },
      { asset: 'Cash / FD', percent: 10, color: '#64748b' }
    ],
    recommendations: [
      { asset: 'Sanchaypatra', action: 'Buy', reason: 'Risk-free return.' },
      { asset: 'Small Cap', action: 'Sell', reason: 'Too volatile for profile.' }
    ],
    riskMetrics: {
        var95: -3.2,
        sharpeRatio: 1.5,
        maxDrawdown: -5.5,
        beta: 0.4,
        volatility: 0.06
    },
    projection: [
        { year: 1, pessimistic: 101, expected: 105, optimistic: 108 },
        { year: 5, pessimistic: 108, expected: 125, optimistic: 140 },
        { year: 10, pessimistic: 118, expected: 155, optimistic: 190 },
        { year: 15, pessimistic: 130, expected: 190, optimistic: 250 },
        { year: 20, pessimistic: 145, expected: 230, optimistic: 320 },
    ],
    stressTests: [
        { name: '2010 Dhaka Crash', impact: -8, description: 'Protected by high bond allocation' },
        { name: 'Inflation Spike', impact: -4, description: 'Real returns diminish' }
    ],
    frontierCurve: [
         { risk: 2, return: 6, optimal: true },
         { risk: 4, return: 7, optimal: true }
    ]
  }
};

export const mockCommunityPosts: CommunityPost[] = [
    { id: 'cp1', user: 'Trader_Rahim', avatar: '👨‍💻', text: 'Bullish divergence on $BATBC. RSI showing strength. Accumulating here for Q4 dividend run. #DSE', tag: '$BATBC', sentiment: 'Bullish', likes: 124, comments: 15, time: '10m' },
    { id: 'cp2', user: 'DhakaWhale', avatar: '🐋', text: 'Institutional selling detected in Textile sector. Be careful with leveraged positions. $MALEKSPIN', tag: '$TEXTILE', sentiment: 'Bearish', likes: 89, comments: 42, time: '45m' },
    { id: 'cp3', user: 'InvestWithSara', avatar: '👩‍💼', text: 'Grameenphone declaring decent dividends despite forex challenges. Long term hold for me.', tag: '$GP', sentiment: 'Bullish', likes: 210, comments: 56, time: '2h' },
    { id: 'cp4', user: 'MarketGuru', avatar: '📈', text: 'DSEX facing resistance at 6350. Needs high volume breakout.', tag: '$DSEX', sentiment: 'Bearish', likes: 67, comments: 8, time: '3h' },
];