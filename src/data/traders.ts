export interface Trade {
  id: number
  symbol: string
  type: 'buy' | 'sell'
  price: number
  quantity: number
  timestamp: string
  pnl: number
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  unlocked: boolean
}

export interface TraderProfile {
  id: string
  name: string
  level: number
  xp: number
  xpToNextLevel: number
  rank: string
  badges: Badge[]
  totalTrades: number
  winRate: number
  totalPnl: number
}

export const initialProfile: TraderProfile = {
  id: 'trader-1',
  name: 'Alex Rivera',
  level: 7,
  xp: 3400,
  xpToNextLevel: 5000,
  rank: 'Silver Trader',
  totalTrades: 142,
  winRate: 68.3,
  totalPnl: 12840.50,
  badges: [
    { id: 'first-trade', name: 'First Trade', description: 'Completed your first trade', icon: '🎯', unlocked: true },
    { id: 'win-streak', name: 'Win Streak', description: '5 winning trades in a row', icon: '🔥', unlocked: true },
    { id: 'big-winner', name: 'Big Winner', description: 'Single trade profit over $1000', icon: '💰', unlocked: true },
    { id: 'diversified', name: 'Diversified', description: 'Traded 10 different symbols', icon: '🌐', unlocked: true },
    { id: 'diamond-hands', name: 'Diamond Hands', description: 'Hold a position for 30 days', icon: '💎', unlocked: false },
    { id: 'market-master', name: 'Market Master', description: 'Reach Gold rank', icon: '👑', unlocked: false },
  ],
}

export const recentTrades: Trade[] = [
  { id: 1, symbol: 'AAPL', type: 'buy', price: 182.50, quantity: 10, timestamp: '2026-05-31T09:30:00', pnl: 245.00 },
  { id: 2, symbol: 'TSLA', type: 'sell', price: 248.30, quantity: 5, timestamp: '2026-05-31T10:15:00', pnl: -120.50 },
  { id: 3, symbol: 'NVDA', type: 'buy', price: 875.20, quantity: 2, timestamp: '2026-05-31T11:00:00', pnl: 430.80 },
  { id: 4, symbol: 'MSFT', type: 'buy', price: 415.60, quantity: 8, timestamp: '2026-05-30T14:30:00', pnl: 188.40 },
  { id: 5, symbol: 'AMZN', type: 'sell', price: 192.80, quantity: 15, timestamp: '2026-05-30T15:45:00', pnl: 320.00 },
  { id: 6, symbol: 'GOOGL', type: 'buy', price: 175.40, quantity: 6, timestamp: '2026-05-29T10:00:00', pnl: -85.20 },
]

export const marketData = [
  { symbol: 'AAPL', price: 184.20, change: 1.70, changePct: 0.93 },
  { symbol: 'TSLA', price: 245.80, change: -2.50, changePct: -1.01 },
  { symbol: 'NVDA', price: 882.40, change: 7.20, changePct: 0.82 },
  { symbol: 'MSFT', price: 418.90, change: 3.30, changePct: 0.79 },
  { symbol: 'AMZN', price: 194.50, change: 1.70, changePct: 0.88 },
]