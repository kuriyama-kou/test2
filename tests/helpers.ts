import { expect, type Page } from '@playwright/test'

/** テスト中の「今日」。実行日に左右されないよう固定する */
export const TODAY = '2026-12-21'

/** 日付を固定して画面を開く。テストごとに localStorage は空なので、初期データから始まる */
export async function open(page: Page, hash = '#/items') {
  await page.clock.install({ time: new Date(`${TODAY}T10:00:00+09:00`) })
  await page.goto(`/${hash}`)
}

/** 表の中から、その文字を含む行を取る */
export function row(page: Page, text: string) {
  return page.getByRole('row').filter({ hasText: text })
}

/** 備品一覧で、その備品の状態を確かめる */
export async function expectItemStatus(page: Page, item: string, status: string) {
  await page.getByRole('link', { name: '備品一覧' }).click()
  await expect(row(page, item).getByText(status, { exact: true })).toBeVisible()
}

type Input = { item?: string; user?: string; start?: string; end?: string }

/** 予約画面に入力して「予約する」を押す（指定しない欄は触らない） */
export async function reserve(page: Page, { item, user, start, end }: Input) {
  if (item !== undefined) await page.getByLabel('備品').selectOption(item)
  if (user !== undefined) await page.getByLabel('利用者名').fill(user)
  if (start !== undefined) await page.getByLabel('開始日').fill(start)
  if (end !== undefined) await page.getByLabel('終了日').fill(end)
  await page.getByRole('button', { name: '予約する' }).click()
}
