import type { ItemStatus } from '../data/types'

const LABELS: Record<ItemStatus, string> = {
  free: '空き',
  reserved: '予約あり',
  lent: '貸出中',
}

/** 備品の状態を色付きで表示する共通部品 */
export function StatusBadge({ status }: { status: ItemStatus }) {
  return <span className={`badge badge-${status}`}>{LABELS[status]}</span>
}
