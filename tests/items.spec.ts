import { expect, test } from '@playwright/test'
import { open, row } from './helpers'

test.beforeEach(({ page }) => open(page))

test('8件と3種類の状態が出る', async ({ page }) => {
  await expect(page.getByText('8件中 8件を表示')).toBeVisible()
  await expect(page.getByRole('row')).toHaveCount(9) // 見出し1行 + 8件
  await expect(row(page, 'ノートPC 1号機')).toContainText('貸出中')
  await expect(row(page, 'デジタルカメラ')).toContainText('予約あり')
  await expect(row(page, 'プロジェクター A')).toContainText('空き')
})

test('名前で絞り込める（大文字小文字は区別しない）', async ({ page }) => {
  await page.getByLabel('名前で探す').fill('hdmi')
  await expect(page.getByText('8件中 1件を表示')).toBeVisible()
  await expect(row(page, 'HDMIケーブル')).toBeVisible()
})

test('名前とカテゴリは両方に合うものだけ出る', async ({ page }) => {
  await page.getByLabel('カテゴリ').selectOption('プロジェクター')
  await expect(page.getByText('8件中 2件を表示')).toBeVisible()
  await page.getByLabel('名前で探す').fill('B')
  await expect(page.getByText('8件中 1件を表示')).toBeVisible()
  await expect(row(page, 'プロジェクター B')).toBeVisible()
})

test('当てはまらないときはメッセージだけ出る', async ({ page }) => {
  await page.getByLabel('名前で探す').fill('存在しない備品')
  await expect(page.getByText('該当する備品がありません')).toBeVisible()
  await expect(page.getByRole('table')).toHaveCount(0)
})
