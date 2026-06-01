import { TraderProfile } from '../data/traders'
import { getXpProgress } from '../utils/gamification'

interface XPBarProps {
  profile: TraderProfile
}

export function XPBar({ profile }: XPBarProps) {
  const progress = getXpProgress(profile)
  return (
    <div className="xpbar" data-testid="xpbar">
      <div className="xpbar__header">
        <div className="xpbar__level" data-testid="level-display">
          <span className="xpbar__level-label">LVL</span>
          <span className="xpbar__level-num">{profile.level}</span>
        </div>
        <div className="xpbar__info">
          <span className="xpbar__rank" data-testid="rank-display">{profile.rank}</span>
          <span className="xpbar__xp" data-testid="xp-display">{profile.xp.toLocaleString()} / {profile.xpToNextLevel.toLocaleString()} XP</span>
        </div>
      </div>
      <div className="xpbar__track" data-testid="xp-progress-track">
        <div
          className="xpbar__fill"
          data-testid="xp-progress-bar"
          style={{ width: progress + '%' }}
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          role="progressbar"
        />
      </div>
      <div className="xpbar__pct" data-testid="xp-percentage">{progress}% to next level</div>
    </div>
  )
}