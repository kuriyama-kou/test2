import { resetDemoData } from './data/store'
import { go, useRoute, type Path } from './router'
import { ItemsPage } from './pages/items/ItemsPage'
import { ReservePage } from './pages/reserve/ReservePage'
import { LendingPage } from './pages/lending/LendingPage'

const TABS: { path: Path; label: string }[] = [
  { path: '/items', label: '備品一覧' },
  { path: '/reserve', label: '予約' },
  { path: '/lending', label: '貸出・返却' },
]

export default function App() {
  const { path, params } = useRoute()

  function handleReset() {
    resetDemoData()
    go('#/items')
    window.location.reload()
  }

  return (
    <>
      <header className="app-header">
        <span className="app-title">備品予約</span>
        <nav className="app-tabs">
          {TABS.map((t) => (
            <a key={t.path} href={`#${t.path}`} className={t.path === path ? 'active' : ''}>
              {t.label}
            </a>
          ))}
        </nav>
        <button className="app-reset" onClick={handleReset}>
          デモデータに戻す
        </button>
      </header>
      {/* key で画面を作り直し、開くたびに最新のデータを読む */}
      <main className="app-main" key={`${path}?${params.toString()}`}>
        {path === '/items' && <ItemsPage />}
        {path === '/reserve' && <ReservePage />}
        {path === '/lending' && <LendingPage />}
      </main>
    </>
  )
}
