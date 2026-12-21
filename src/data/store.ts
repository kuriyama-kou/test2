// データの読み書きはすべてここを通す（画面から localStorage を直接触らない）
import type {
  AddReservationResult,
  Item,
  ItemStatus,
  NewReservation,
  Reservation,
  ReservationStatus,
} from './types'

const ITEMS_KEY = 'bihin.items'
const RESERVATIONS_KEY = 'bihin.reservations'

const SEED_ITEMS: Item[] = [
  { id: 'pc-01', name: 'ノートPC 1号機', category: 'PC', location: '3F 総務' },
  { id: 'pc-02', name: 'ノートPC 2号機', category: 'PC', location: '3F 総務' },
  { id: 'proj-01', name: 'プロジェクター A', category: 'プロジェクター', location: '2F 会議室前' },
  { id: 'proj-02', name: 'プロジェクター B', category: 'プロジェクター', location: '2F 会議室前' },
  { id: 'cam-01', name: 'デジタルカメラ', category: 'カメラ', location: '3F 総務' },
  { id: 'mic-01', name: 'ワイヤレスマイク', category: '音響', location: '2F 倉庫' },
  { id: 'wifi-01', name: 'モバイルWi-Fi', category: '通信', location: '3F 総務' },
  { id: 'cable-01', name: 'HDMIケーブル（10m）', category: 'ケーブル', location: '2F 倉庫' },
]

/** 今日の日付 'YYYY-MM-DD'（ローカル時刻） */
export function today(): string {
  return toDateString(new Date())
}

function toDateString(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function addDays(base: string, days: number): string {
  const [y, m, d] = base.split('-').map(Number)
  return toDateString(new Date(y, m - 1, d + days))
}

function seedReservations(): Reservation[] {
  const t = today()
  const now = new Date().toISOString()
  return [
    { id: 'r-seed-1', itemId: 'pc-01', userName: '佐藤', startDate: t, endDate: addDays(t, 1), status: 'lent', createdAt: now },
    { id: 'r-seed-2', itemId: 'cam-01', userName: '鈴木', startDate: addDays(t, 1), endDate: addDays(t, 2), status: 'reserved', createdAt: now },
  ]
}

function load<T>(key: string, fallback: () => T): T {
  const raw = localStorage.getItem(key)
  if (raw) {
    try {
      return JSON.parse(raw) as T
    } catch {
      // 壊れていたら初期データに戻す
    }
  }
  const value = fallback()
  localStorage.setItem(key, JSON.stringify(value))
  return value
}

function saveReservations(list: Reservation[]) {
  localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(list))
}

/** 備品の一覧（初期データの順） */
export function getItems(): Item[] {
  return load(ITEMS_KEY, () => SEED_ITEMS)
}

/** 備品を1件取る */
export function getItem(id: string): Item | undefined {
  return getItems().find((i) => i.id === id)
}

/** カテゴリの一覧（重複なし・初期データに出てくる順） */
export function getCategories(): string[] {
  return [...new Set(getItems().map((i) => i.category))]
}

/** 予約の一覧（開始日の早い順） */
export function getReservations(): Reservation[] {
  return [...load(RESERVATIONS_KEY, seedReservations)].sort(
    (a, b) => a.startDate.localeCompare(b.startDate) || a.createdAt.localeCompare(b.createdAt),
  )
}

/** 備品の今の状態：貸出中 > 予約あり > 空き */
export function getItemStatus(itemId: string): ItemStatus {
  const list = getReservations().filter((r) => r.itemId === itemId)
  if (list.some((r) => r.status === 'lent')) return 'lent'
  const t = today()
  if (list.some((r) => r.status === 'reserved' && r.endDate >= t)) return 'reserved'
  return 'free'
}

function formatShort(date: string): string {
  const [, m, d] = date.split('-').map(Number)
  return `${m}/${d}`
}

/** 予約を追加する。入力チェックと期間の重なりチェックも行う */
export function addReservation(input: NewReservation): AddReservationResult {
  const userName = input.userName.trim()
  const { itemId, startDate, endDate } = input

  if (!itemId || !getItem(itemId)) return { ok: false, error: '備品を選んでください' }
  if (!userName) return { ok: false, error: '利用者名を入れてください' }
  if (!startDate || !endDate) return { ok: false, error: '開始日と終了日を入れてください' }
  if (startDate < today()) return { ok: false, error: '開始日は今日以降にしてください' }
  if (endDate < startDate) return { ok: false, error: '終了日は開始日以降にしてください' }

  const all = getReservations()
  const conflict = all.find(
    (r) =>
      r.itemId === itemId &&
      (r.status === 'reserved' || r.status === 'lent') &&
      startDate <= r.endDate &&
      endDate >= r.startDate,
  )
  if (conflict) {
    return {
      ok: false,
      error: `この期間はすでに予約があります（${formatShort(conflict.startDate)}〜${formatShort(conflict.endDate)} ${conflict.userName}さん）`,
    }
  }

  const reservation: Reservation = {
    id: `r-${Date.now()}`,
    itemId,
    userName,
    startDate,
    endDate,
    status: 'reserved',
    createdAt: new Date().toISOString(),
  }
  saveReservations([...all, reservation])
  return { ok: true, reservation }
}

/** 予約の状態を変える（貸出・返却） */
export function setReservationStatus(id: string, status: ReservationStatus): void {
  saveReservations(getReservations().map((r) => (r.id === id ? { ...r, status } : r)))
}

/** 初期データに戻す */
export function resetDemoData(): void {
  localStorage.setItem(ITEMS_KEY, JSON.stringify(SEED_ITEMS))
  saveReservations(seedReservations())
}
