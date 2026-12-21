# CLAUDE.md

社内備品の予約・貸出管理アプリ（React 19 + Vite + TypeScript、データは localStorage）。3人が並行で作る。仕様は `docs/SPEC.md` がすべて。

## 担当範囲（範囲の外は変えない）
- 最初に、相手が誰（リーダー／新人A／新人B）か分からなければ聞く
- 新人A：`src/pages/items/` だけ／新人B：`src/pages/reserve/` だけ／リーダー：それ以外すべて
- 範囲の外（共通の `src/data/` `src/router.ts` `src/App.tsx` `src/index.css` `package.json` など）を直したくなっても変えず、「リーダーに頼んでください」と伝える。ライブラリは追加しない

## 起動と確認
- 初回とマージ後に `npm install`。起動は `npm run dev` → http://localhost:5177
- 変更したら `npm run build` が通ることと、ブラウザで SPEC の「完了の目安」どおり動くことを確かめてから人に見せる

## Git（人に言われなくても AI がやる）
- 作業の前に必ず `git switch main` → `git pull` で最新にし、PR ごとに新しいブランチを作る（例 `a/items-filter`）
- 人が OK を出したら、コミット（日本語メッセージ）→ プッシュ → `gh pr create` で PR を出す。PR は15〜20分で作れる大きさ（SPEC の PR 表の1行分）
- **マージはリーダーが GitHub の画面で行う。AI はマージしない**（`gh pr merge` も使わない）

## 新人への伝え方
- 専門用語を避けて、短く伝える。やったことと、次に人がすること（画面で確認・OK を出す）だけ言う
