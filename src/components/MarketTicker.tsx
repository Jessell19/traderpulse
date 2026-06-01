import { marketData } from '../data/traders'

export function MarketTicker() {
  return (
    <div className="ticker" data-testid="market-ticker">
      {marketData.map((m) => (
        <div key={m.symbol} className="ticker__item" data-testid="ticker-item">
          <span className="ticker__symbol">{m.symbol}</span>
          <span className="ticker__price">${m.price.toFixed(2)}</span>
          <span className={'ticker__change ' + (m.change >= 0 ? 'ticker__change--pos' : 'ticker__change--neg')}>
            {m.change >= 0 ? '+' : ''}{m.changePct.toFixed(2)}%
          </span>
        </div>
      ))}
    </div>
  )
}