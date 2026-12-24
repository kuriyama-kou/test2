import { expect, test } from '@playwright/test'
import { expectItemStatus, open, reserve, row } from './helpers'

test('返却すると一番下に移り、ボタンが消える', async ({ page }) => {
  await open(page, '#/lending')
  await expect(page.getByRole('row').nth(1)).toContainText('佐藤')
  await row(page, '佐藤').getByRole('button', { name: '返却' }).click()
  const last = page.getByRole('row').last()
  await expect(last).toContainText('佐藤')
  await expect(last).toContainText('返却済み')
  await expect(last.getByRole('button')).toHaveCount(0)
})

test('デモの流れ：予約 → 重なりエラー → 貸出 → 返却 → 空き', async ({ page }) => {
  await open(page)
  await row(page, 'プロジェクター A').getByRole('button', { name: '予約する' }).click()
  await reserve(page, { user: '山田' })
  await expect(page.getByText('予約しました：プロジェクター A（2026-12-21〜2026-12-21） 山田さん')).toBeVisible()
  await expect(page.getByLabel('利用者名')).toHaveValue('')
  await reserve(page, { user: '山田' })
  await expect(page.getByText('この期間はすでに予約があります（12/21〜12/21 山田さん）')).toBeVisible()
  await expectItemStatus(page, 'プロジェクター A', '予約あり')

  await page.getByRole('link', { name: '貸出・返却' }).click()
  await row(page, '山田').getByRole('button', { name: '貸出' }).click()
  await expectItemStatus(page, 'プロジェクター A', '貸出中')

  await page.getByRole('link', { name: '貸出・返却' }).click()
  await row(page, '山田').getByRole('button', { name: '返却' }).click()
  await expectItemStatus(page, 'プロジェクター A', '空き')
})

test('再読み込みしても残り、「デモデータに戻す」で初期データに戻る', async ({ page }) => {
  await open(page, '#/reserve')
  await reserve(page, { item: 'proj-01', user: '山田' })
  await expect(page.getByText('予約しました')).toBeVisible()
  await page.reload()
  await expectItemStatus(page, 'プロジェクター A', '予約あり')

  await page.getByRole('button', { name: 'デモデータに戻す' }).click()
  await expect(row(page, 'プロジェクター A')).toContainText('空き')
  await page.getByRole('link', { name: '貸出・返却' }).click()
  await expect(page.getByRole('row')).toHaveCount(3) // 見出し1行 + 初期データ2件
})
