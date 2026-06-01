import { TraderProfile, Badge } from '../data/traders'

export function getXpProgress(profile: TraderProfile): number {
  return Math.round((profile.xp / profile.xpToNextLevel) * 100)
}

export function getUnlockedBadges(profile: TraderProfile): Badge[] {
  return profile.badges.filter((b) => b.unlocked)
}

export function getLockedBadges(profile: TraderProfile): Badge[] {
  return profile.badges.filter((b) => !b.unlocked)
}

export function addXp(profile: TraderProfile, amount: number): TraderProfile {
  const newXp = profile.xp + amount
  if (newXp >= profile.xpToNextLevel) {
    return {
      ...profile,
      xp: newXp - profile.xpToNextLevel,
      level: profile.level + 1,
      xpToNextLevel: Math.round(profile.xpToNextLevel * 1.5),
      rank: getRank(profile.level + 1),
    }
  }
  return { ...profile, xp: newXp }
}

export function getRank(level: number): string {
  if (level < 5) return 'Bronze Trader'
  if (level < 10) return 'Silver Trader'
  if (level < 20) return 'Gold Trader'
  if (level < 30) return 'Platinum Trader'
  return 'Diamond Trader'
}

export function calculateWinRate(trades: { pnl: number }[]): number {
  if (trades.length === 0) return 0
  const wins = trades.filter((t) => t.pnl > 0).length
  return Math.round((wins / trades.length) * 100 * 10) / 10
}