import { TraderProfile } from '../data/traders'
import { getUnlockedBadges, getLockedBadges } from '../utils/gamification'

interface BadgeGridProps {
  profile: TraderProfile
}

export function BadgeGrid({ profile }: BadgeGridProps) {
  const unlocked = getUnlockedBadges(profile)
  const locked = getLockedBadges(profile)

  return (
    <div className="badge-grid" data-testid="badge-grid">
      <h3 className="badge-grid__title">🏅 Badges <span className="badge-grid__count">{unlocked.length}/{profile.badges.length}</span></h3>
      <div className="badge-grid__items">
        {unlocked.map((b) => (
          <div key={b.id} className="badge badge--unlocked" data-testid="badge-unlocked" title={b.description}>
            <span className="badge__icon">{b.icon}</span>
            <span className="badge__name">{b.name}</span>
          </div>
        ))}
        {locked.map((b) => (
          <div key={b.id} className="badge badge--locked" data-testid="badge-locked" title={b.description}>
            <span className="badge__icon">🔒</span>
            <span className="badge__name">{b.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}