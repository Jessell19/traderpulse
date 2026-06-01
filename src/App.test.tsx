import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'
import { getXpProgress, getUnlockedBadges, getLockedBadges, addXp, getRank, calculateWinRate } from './utils/gamification'
import { initialProfile } from './data/traders'

describe('Gamification Logic', () => {
  it('getXpProgress returns correct percentage', () => {
    expect(getXpProgress(initialProfile)).toBe(68)
  })
  it('getUnlockedBadges returns only unlocked', () => {
    const unlocked = getUnlockedBadges(initialProfile)
    unlocked.forEach(b => expect(b.unlocked).toBe(true))
  })
  it('getLockedBadges returns only locked', () => {
    const locked = getLockedBadges(initialProfile)
    locked.forEach(b => expect(b.unlocked).toBe(false))
  })
  it('addXp increases xp correctly', () => {
    const updated = addXp(initialProfile, 100)
    expect(updated.xp).toBe(initialProfile.xp + 100)
  })
  it('addXp levels up when xp exceeds threshold', () => {
    const updated = addXp(initialProfile, 2000)
    expect(updated.level).toBe(initialProfile.level + 1)
  })
  it('getRank returns Bronze for level < 5', () => { expect(getRank(3)).toBe('Bronze Trader') })
  it('getRank returns Silver for level 5-9', () => { expect(getRank(7)).toBe('Silver Trader') })
  it('getRank returns Gold for level 10-19', () => { expect(getRank(15)).toBe('Gold Trader') })
  it('getRank returns Platinum for level 20-29', () => { expect(getRank(25)).toBe('Platinum Trader') })
  it('getRank returns Diamond for level 30+', () => { expect(getRank(30)).toBe('Diamond Trader') })
  it('calculateWinRate returns 0 for empty trades', () => { expect(calculateWinRate([])).toBe(0) })
  it('calculateWinRate calculates correctly', () => {
    const trades = [{ pnl: 100 }, { pnl: -50 }, { pnl: 200 }, { pnl: -30 }]
    expect(calculateWinRate(trades)).toBe(50)
  })
})

describe('TraderPulse App', () => {
  it('renders the app', () => { render(<App />); expect(screen.getByTestId('app')).toBeInTheDocument() })
  it('displays TraderPulse title', () => { render(<App />); expect(screen.getByText('TraderPulse')).toBeInTheDocument() })
  it('renders market ticker', () => { render(<App />); expect(screen.getByTestId('market-ticker')).toBeInTheDocument() })
  it('renders ticker items', () => { render(<App />); expect(screen.getAllByTestId('ticker-item').length).toBeGreaterThan(0) })
  it('renders stats bar', () => { render(<App />); expect(screen.getByTestId('stats-bar')).toBeInTheDocument() })
  it('renders xp bar', () => { render(<App />); expect(screen.getByTestId('xpbar')).toBeInTheDocument() })
  it('renders level display', () => { render(<App />); expect(screen.getByTestId('level-display')).toBeInTheDocument() })
  it('renders xp progress bar', () => { render(<App />); expect(screen.getByTestId('xp-progress-bar')).toBeInTheDocument() })
  it('renders rank display', () => { render(<App />); expect(screen.getByTestId('rank-display')).toBeInTheDocument() })
  it('renders badge grid', () => { render(<App />); expect(screen.getByTestId('badge-grid')).toBeInTheDocument() })
  it('renders unlocked badges', () => { render(<App />); expect(screen.getAllByTestId('badge-unlocked').length).toBeGreaterThan(0) })
  it('renders locked badges', () => { render(<App />); expect(screen.getAllByTestId('badge-locked').length).toBeGreaterThan(0) })
  it('renders trade list', () => { render(<App />); expect(screen.getByTestId('trade-list')).toBeInTheDocument() })
  it('renders trade items', () => { render(<App />); expect(screen.getAllByTestId('trade-item').length).toBeGreaterThan(0) })
  it('simulate trade button adds xp', () => {
    render(<App />)
    const xpBefore = screen.getByTestId('xp-display').textContent
    fireEvent.click(screen.getByTestId('simulate-trade-btn'))
    const xpAfter = screen.getByTestId('xp-display').textContent
    expect(xpAfter).not.toBe(xpBefore)
  })
  it('renders deploy info section', () => { render(<App />); expect(screen.getByTestId('deploy-info')).toBeInTheDocument() })
  it('renders trader name', () => { render(<App />); expect(screen.getByTestId('trader-name')).toBeInTheDocument() })
})