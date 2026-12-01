import { formatCurrency } from '../utils/currency'

interface TotalCardProps {
  pending: number
  paid: number
}

export function TotalCard({ pending, paid }: TotalCardProps) {
  const allPaid = pending === 0

  return (
    <div className="card total-card">
      <p className="total-card__label">A pagar</p>
      <strong
        className={`total-card__value ${allPaid ? 'positive' : 'negative'}`}
      >
        {formatCurrency(pending)}
      </strong>
      {paid > 0 && (
        <p className="total-card__detail">Já pago: {formatCurrency(paid)}</p>
      )}
    </div>
  )
}
