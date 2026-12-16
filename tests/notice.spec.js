import { test, expect } from '@playwright/test';
const url = 'file://' + process.cwd() + '/index.html';

test('最初は5件とも未読', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByText('未読 5 件')).toBeVisible();
});

test('メンテナンスで絞り込むと1件だけ出る', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('button', { name: 'メンテナンス' }).click();
  await expect(page.locator('tbody tr')).toHaveCount(1);
});

test('押した行は既読になり、未読の数が減る', async ({ page }) => {
  await page.goto(url);
  await page.getByText('年末年始の営業日について').click();
  await expect(page.getByText('未読 4 件')).toBeVisible();
});

test('選んでいる絞り込みのボタンは aria-pressed で伝わる', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('button', { name: '新機能' }).click();
  await expect(page.getByRole('button', { name: '新機能' })).toHaveAttribute('aria-pressed', 'true');
});

test('キーボードだけで行を既読にできる', async ({ page }) => {
  await page.goto(url);
  await page.keyboard.press('Tab');
  for (let i = 0; i < 5; i++) await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.getByText('未読 4 件')).toBeVisible({ timeout: 2000 });
});
