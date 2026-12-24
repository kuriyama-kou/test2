# 備品予約

社内備品の予約・貸出管理アプリ（デモ用）。仕様は [docs/SPEC.md](docs/SPEC.md)。

## 動かし方

```powershell
npm install
npm run dev
```

http://localhost:5177 を開く。

| コマンド | 内容 |
|---|---|
| `npm run dev` | 開発サーバー（ポート 5177） |
| `npm run build` | 型チェック＋本番用ビルド |
| `npm run typecheck` | 型チェックだけ |
| `npm test` | 画面の自動テスト（ビルドも含む） |

## 自動テスト

Playwright が `tests/` のテストコードどおりにブラウザを操作し、仕様どおり動くか確かめる。

- 手元では Windows に入っている Edge を使う。結果は `npx playwright show-report` で見られる
- GitHub では、PR を出したときと main にマージしたときに自動で動く（`.github/workflows/test.yml`）
- テストの中の「今日」は 2026-12-21 に固定している
