// 予約登録（担当：新人B）。仕様は docs/SPEC.md の「2. 予約登録」
import { useState, type FormEvent } from 'react'
import { addReservation, getItemStatus, getItems, today } from '../../data/store'
import { StatusBadge } from '../../components/StatusBadge'
import './ReservePage.css'

export function ReservePage() {
  const items = getItems()
  const [itemId, setItemId] = useState('')
  const [userName, setUserName] = useState('')
  const [startDate, setStartDate] = useState(today())
  const [endDate, setEndDate] = useState(today())
  const [message, setMessage] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const result = addReservation({ itemId, userName, startDate, endDate })
    setMessage(result.ok ? '予約しました' : result.error)
  }

  return (
    <section>
      <h1>予約</h1>
      {message && <p className="reserve-message">{message}</p>}
      <form className="reserve-form" onSubmit={handleSubmit}>
        <label className="reserve-row">
          <span className="reserve-label">備品</span>
          <select value={itemId} onChange={(e) => setItemId(e.target.value)}>
            <option value="">選んでください</option>
            {items.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}（{item.location}）
              </option>
            ))}
          </select>
          {itemId && <StatusBadge status={getItemStatus(itemId)} />}
        </label>
        <label className="reserve-row">
          <span className="reserve-label">利用者名</span>
          <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)} />
        </label>
        <label className="reserve-row">
          <span className="reserve-label">開始日</span>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </label>
        <label className="reserve-row">
          <span className="reserve-label">終了日</span>
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        </label>
        <div className="reserve-row">
          <span className="reserve-label" />
          <button type="submit" className="reserve-submit">
            予約する
          </button>
        </div>
      </form>
    </section>
  )
}
