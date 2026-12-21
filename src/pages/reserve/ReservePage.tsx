// 予約登録（担当：新人B）。仕様は docs/SPEC.md の「2. 予約登録」
import { useState, type FormEvent } from 'react'
import { addReservation, getItem, getItemStatus, getItems, today } from '../../data/store'
import { StatusBadge } from '../../components/StatusBadge'
import { go, useRoute } from '../../router'
import './ReservePage.css'

export function ReservePage() {
  const items = getItems()
  // URL に ?item= があれば、その備品を選んだ状態で開く
  const { params } = useRoute()
  const initialItemId = params.get('item') ?? ''
  const [itemId, setItemId] = useState(getItem(initialItemId) ? initialItemId : '')
  const [userName, setUserName] = useState('')
  const [startDate, setStartDate] = useState(today())
  const [endDate, setEndDate] = useState(today())
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  // 入力を変えたら、前のエラー・メッセージは消す
  function clearMessages() {
    setError('')
    setMessage('')
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const result = addReservation({ itemId, userName, startDate, endDate })
    if (result.ok) {
      const { reservation } = result
      const itemName = getItem(reservation.itemId)?.name ?? ''
      setError('')
      setMessage(
        `予約しました：${itemName}（${reservation.startDate}〜${reservation.endDate}） ${reservation.userName}さん`,
      )
      setUserName('') // 利用者名だけ空にする
    } else {
      setMessage('')
      setError(result.error) // 入力はそのまま残す
    }
  }

  return (
    <section>
      <h1>予約</h1>
      {error && <p className="reserve-error">{error}</p>}
      {message && (
        <div className="reserve-success">
          <p className="reserve-success-text">{message}</p>
          <button type="button" className="reserve-back" onClick={() => go('#/items')}>
            備品一覧へ戻る
          </button>
        </div>
      )}
      <form className="reserve-form" onSubmit={handleSubmit} onChange={clearMessages}>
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
