import { TraderProfile } from '../data/traders'

interface StatsBarProps {
  profile: TraderProfile
}

export function StatsBar({ profile }: StatsBarProps) {
  return (
    <div className="stats-bar" data-testid="stats-bar">
      <div className="stat" data-testid="stat-total-trades">
        <span className="stat__value">{profile.totalTrades}</span>
        <span className="stat__label">Total Trades</span>
      </div>
      <div className="stat" data-testid="stat-win-rate">
        <span className="stat__value">{profile.winRate}%</span>
        <span className="stat__label">Win Rate</span>
      </div>
      <div className="stat" data-testid="stat-total-pnl">
        <span className={'stat__value ' + (profile.totalPnl >= 0 ? 'stat__value--pos' : 'stat__value--neg')} data-testid="total-pnl">
          {profile.totalPnl >= 0 ? '+' : ''}${profile.totalPnl.toLocaleString()}
        </span>
        <span className="stat__label">Total P&L</span>
      </div>
      <div className="stat" data-testid="stat-badges">
        <span className="stat__value">{profile.badges.filter(b => b.unlocked).length}</span>
        <span className="stat__label">Badges</span>
      </div>
    </div>
  )
}