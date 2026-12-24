import { defineConfig } from '@playwright/test'

const PORT = 4177 // 開発サーバー（5177）とぶつからない番号
const isCI = !!process.env.CI

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    // 手元では Windows に入っている Edge を使う（ブラウザの追加ダウンロードが不要）
    channel: isCI ? undefined : 'msedge',
    locale: 'ja-JP',
    timezoneId: 'Asia/Tokyo',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  // 本番用ビルド（型チェック込み）を作り、それをテストする
  webServer: {
    command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
  },
})
