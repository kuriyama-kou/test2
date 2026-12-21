// 備品一覧（担当：新人A）。仕様は docs/SPEC.md の「1. 備品一覧」
import { getItems } from '../../data/store'
import './ItemsPage.css'

export function ItemsPage() {
  const items = getItems()

  return (
    <section>
      <h1>備品一覧</h1>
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
          {items.map((item) => (
            <tr key={item.id}>
              <td className="items-name">{item.name}</td>
              <td>{item.category}</td>
              <td>{item.location}</td>
              <td></td>
              <td></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
