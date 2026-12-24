import { expect, test } from '@playwright/test'
import { open, reserve, TODAY } from './helpers'

test('一覧の「予約する」から来ると備品が選ばれている', async ({ page }) => {
  await open(page, '#/reserve?item=proj-01')
  await expect(page.getByLabel('備品')).toHaveValue('proj-01')
  await expect(page.getByLabel('開始日')).toHaveValue(TODAY)
  await expect(page.getByLabel('終了日')).toHaveValue(TODAY)
})

// 仕様書の「addReservation のエラー文言」の表と対応
const ERRORS = [
  { name: '備品なし', input: { user: '山田' }, error: '備品を選んでください' },
  { name: '利用者名が空白だけ', input: { item: 'proj-01', user: '  ' }, error: '利用者名を入れてください' },
  { name: '開始日なし', input: { item: 'proj-01', user: '山田', start: '' }, error: '開始日と終了日を入れてください' },
  { name: '終了日なし', input: { item: 'proj-01', user: '山田', end: '' }, error: '開始日と終了日を入れてください' },
  { name: '開始日が昨日', input: { item: 'proj-01', user: '山田', start: '2026-12-20' }, error: '開始日は今日以降にしてください' },
  { name: '終了日が開始日より前', input: { item: 'proj-01', user: '山田', start: '2026-12-23', end: '2026-12-22' }, error: '終了日は開始日以降にしてください' },
  // カメラは初期データで 12/22〜12/23 に鈴木さんの予約がある
  { name: '最終日だけ重なる', input: { item: 'cam-01', user: '山田', start: '2026-12-23', end: '2026-12-24' }, error: 'この期間はすでに予約があります（12/22〜12/23 鈴木さん）' },
  { name: '初日だけ重なる', input: { item: 'cam-01', user: '山田', start: '2026-12-21', end: '2026-12-22' }, error: 'この期間はすでに予約があります（12/22〜12/23 鈴木さん）' },
]

for (const { name, input, error } of ERRORS) {
  test(`エラー：${name}`, async ({ page }) => {
    await open(page, '#/reserve')
    await reserve(page, input)
    await expect(page.getByText(error, { exact: true })).toBeVisible()
    await expect(page.getByLabel('利用者名')).toHaveValue(input.user) // 入力は残る
    await expect(page.getByText('予約しました')).toHaveCount(0)
  })
}

test('既存の予約の前日と翌日は予約できる', async ({ page }) => {
  await open(page, '#/reserve')
  await reserve(page, { item: 'cam-01', user: '前日', start: '2026-12-21', end: '2026-12-21' })
  await expect(page.getByText('予約しました：デジタルカメラ（2026-12-21〜2026-12-21） 前日さん')).toBeVisible()
  await reserve(page, { user: '翌日', start: '2026-12-24', end: '2026-12-24' })
  await expect(page.getByText('予約しました：デジタルカメラ（2026-12-24〜2026-12-24） 翌日さん')).toBeVisible()
})

test('入力を変えるとエラーが消える', async ({ page }) => {
  await open(page, '#/reserve?item=proj-01')
  await reserve(page, {})
  await expect(page.getByText('利用者名を入れてください')).toBeVisible()
  await page.getByLabel('利用者名').fill('山')
  await expect(page.getByText('利用者名を入れてください')).toHaveCount(0)
})
