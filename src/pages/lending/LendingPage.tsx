// 貸出・返却（担当：リーダー）。仕様は docs/SPEC.md の「3. 貸出・返却」
import { getItem, getReservations } from '../../data/store'
import type { Reservation, ReservationStatus } from '../../data/types'
import './LendingPage.css'

const STATUS_LABELS: Record<ReservationStatus, string> = {
  reserved: '予約中',
  lent: '貸出中',
  returned: '返却済み',
}

/** 開始日の早い順のまま、返却済みだけ一番下にまとめる */
function sortForList(list: Reservation[]): Reservation[] {
  return [
    ...list.filter((r) => r.status !== 'returned'),
    ...list.filter((r) => r.status === 'returned'),
  ]
}

export function LendingPage() {
  const reservations = sortForList(getReservations())

  return (
    <section>
      <h1>貸出・返却</h1>
      {reservations.length === 0 ? (
        <p className="lending-empty">予約はまだありません</p>
      ) : (
        <table className="lending-table">
          <thead>
            <tr>
              <th>備品名</th>
              <th>利用者</th>
              <th>期間</th>
              <th>状態</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((r) => (
              <tr key={r.id} className={r.status === 'returned' ? 'lending-returned' : ''}>
                <td>{getItem(r.itemId)?.name ?? r.itemId}</td>
                <td>{r.userName}</td>
                <td>
                  {r.startDate}〜{r.endDate}
                </td>
                <td>
                  <span className={`lending-status lending-status-${r.status}`}>
                    {STATUS_LABELS[r.status]}
                  </span>
                </td>
                <td></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
