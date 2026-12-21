export type Item = {
  id: string
  name: string
  category: string
  location: string
}

export type ReservationStatus = 'reserved' | 'lent' | 'returned'

export type Reservation = {
  id: string
  itemId: string
  userName: string
  startDate: string // 'YYYY-MM-DD'
  endDate: string // 'YYYY-MM-DD'
  status: ReservationStatus
  createdAt: string // ISO 日時
}

export type ItemStatus = 'free' | 'reserved' | 'lent'

export type NewReservation = {
  itemId: string
  userName: string
  startDate: string
  endDate: string
}

export type AddReservationResult =
  | { ok: true; reservation: Reservation }
  | { ok: false; error: string }
