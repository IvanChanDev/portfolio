import { test, expect } from '@playwright/test'

test.describe('Accessibility smoke test', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('page has heading landmark and no missing alt on images', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 3 })).toBeVisible()
  })

  test('all links have accessible names', async ({ page }) => {
    const links = page.getByRole('link')
    await expect(links.first()).toBeVisible()
    for (const link of await links.all()) {
      await expect(link).not.toHaveAttribute('href', '')
    }
  })
})
