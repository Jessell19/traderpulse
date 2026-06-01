import { useState } from 'react'
import { initialProfile, recentTrades } from './data/traders'
import { addXp } from './utils/gamification'
import { XPBar } from './components/XPBar'
import { BadgeGrid } from './components/BadgeGrid'
import { TradeList } from './components/TradeList'
import { MarketTicker } from './components/MarketTicker'
import { StatsBar } from './components/StatsBar'
import './App.css'

function App() {
  const [profile, setProfile] = useState(initialProfile)
  const [trades] = useState(recentTrades)

  function handleSimulateTrade() {
    const xpGain = Math.floor(Math.random() * 150) + 50
    setProfile((prev) => addXp(prev, xpGain))
  }

  return (
    <div className="app" data-testid="app">
      <header className="header">
        <div className="header__inner">
          <div className="header__logo">
            <span>📈</span>
            <span className="header__title">TraderPulse</span>
          </div>
          <MarketTicker />
          <div className="header__user">
            <span className="header__name" data-testid="trader-name">{profile.name}</span>
            <button className="header__sim-btn" onClick={handleSimulateTrade} data-testid="simulate-trade-btn">
              + Simulate Trade
            </button>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="main__inner">
          <div className="main__headline">
            <h1><em>AI-Powered</em> Trading Dashboard</h1>
            <p>Track performance, earn XP, unlock badges, and level up your trading game</p>
          </div>

          <StatsBar profile={profile} />
          <XPBar profile={profile} />
          <BadgeGrid profile={profile} />

          <div className="dashboard">
            <div className="dashboard__main">
              <TradeList trades={trades} />
            </div>
            <div className="dashboard__side">
              <div className="deploy-info" data-testid="deploy-info">
                <h3 className="deploy-info__title">🚀 Architecture</h3>
                <div className="deploy-info__items">
                  <div className="deploy-info__item">
                    <span className="deploy-info__icon">▲</span>
                    <div>
                      <p className="deploy-info__name">Frontend</p>
                      <p className="deploy-info__detail">Vercel · Next.js</p>
                    </div>
                  </div>
                  <div className="deploy-info__item">
                    <span className="deploy-info__icon">☁️</span>
                    <div>
                      <p className="deploy-info__name">Backend</p>
                      <p className="deploy-info__detail">Cloud Run · FastAPI</p>
                    </div>
                  </div>
                  <div className="deploy-info__item">
                    <span className="deploy-info__icon">🔐</span>
                    <div>
                      <p className="deploy-info__name">Secrets</p>
                      <p className="deploy-info__detail">GCP Secret Manager</p>
                    </div>
                  </div>
                  <div className="deploy-info__item">
                    <span className="deploy-info__icon">🤖</span>
                    <div>
                      <p className="deploy-info__name">AI Layer</p>
                      <p className="deploy-info__detail">Gemini API · Decoupled</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App