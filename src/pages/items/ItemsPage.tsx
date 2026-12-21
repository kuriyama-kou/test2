// 備品一覧（担当：新人A）。仕様は docs/SPEC.md の「1. 備品一覧」
import { useState } from 'react'
import { getCategories, getItemStatus, getItems } from '../../data/store'
import { go } from '../../router'
import { StatusBadge } from '../../components/StatusBadge'
import './ItemsPage.css'

export function ItemsPage() {
  const items = getItems()
  const categories = getCategories()
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState('') // '' は「すべて」

  // 名前の部分一致（大文字小文字は区別しない）と、カテゴリの AND で絞る
  const word = keyword.toLowerCase()
  const filtered = items.filter(
    (item) =>
      item.name.toLowerCase().includes(word) && (category === '' || item.category === category),
  )

  return (
    <section>
      <h1>備品一覧</h1>
      <div className="items-filter">
        <label className="items-filter-field">
          <span className="items-filter-label">名前で探す</span>
          <input type="text" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
        </label>
        <label className="items-filter-field">
          <span className="items-filter-label">カテゴリ</span>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">すべて</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="items-count">
        {items.length}件中 {filtered.length}件を表示
      </p>

      {filtered.length === 0 ? (
        <p className="items-empty">該当する備品がありません</p>
      ) : (
        <table className="items-table">
          <thead>
            <tr>
              <th>名前</th>
              <th>カテゴリ</th>
              <th>置き場所</th>
              <th>状態</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id}>
                <td className="items-name">{item.name}</td>
                <td>{item.category}</td>
                <td>{item.location}</td>
                <td>
                  <StatusBadge status={getItemStatus(item.id)} />
                </td>
                <td>
                  {/* 状態に関係なく押せる（重なりは予約画面で弾く） */}
                  <button
                    type="button"
                    className="items-reserve"
                    onClick={() => go(`#/reserve?item=${item.id}`)}
                  >
                    予約する
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
