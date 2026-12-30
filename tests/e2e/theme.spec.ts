import { test, expect } from '@playwright/test'

test.describe('Theme toggle', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    // Ensure a clean preference so the test is deterministic across runs
    await page.evaluate(() => localStorage.removeItem('portfolio-theme'))
  })

  test('starts in dark mode and toggles to light', async ({ page }) => {
    const pageBg = page.locator('body')
    await expect(pageBg).toHaveCSS('background-color', /rgb\(11, 18, 32\)/) // #0b1220

    await page.getByRole('button', { name: 'Switch to light mode' }).click()
    await expect(pageBg).toHaveCSS('background-color', /rgb\(248, 250, 252\)/) // #f8fafc

    // reload: preference should persist
    await page.reload()
    await expect(pageBg).toHaveCSS('background-color', /rgb\(248, 250, 252\)/)
  })
})
