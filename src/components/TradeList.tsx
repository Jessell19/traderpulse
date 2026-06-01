import { Trade } from '../data/traders'

interface TradeListProps {
  trades: Trade[]
}

export function TradeList({ trades }: TradeListProps) {
  return (
    <div className="trade-list" data-testid="trade-list">
      <h3 className="trade-list__title">📊 Recent Trades</h3>
      <div className="trade-list__items">
        {trades.map((t) => (
          <div key={t.id} className="trade-item" data-testid="trade-item" data-type={t.type}>
            <div className="trade-item__left">
              <span className="trade-item__symbol">{t.symbol}</span>
              <span className={'trade-item__type trade-item__type--' + t.type}>{t.type.toUpperCase()}</span>
            </div>
            <div className="trade-item__mid">
              <span className="trade-item__price">${t.price.toFixed(2)}</span>
              <span className="trade-item__qty">×{t.quantity}</span>
            </div>
            <div className="trade-item__right">
              <span className={'trade-item__pnl ' + (t.pnl >= 0 ? 'trade-item__pnl--pos' : 'trade-item__pnl--neg')} data-testid="trade-pnl">
                {t.pnl >= 0 ? '+' : ''}${t.pnl.toFixed(2)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}