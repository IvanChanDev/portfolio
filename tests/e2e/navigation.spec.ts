import { test, expect } from '@playwright/test'

test.describe('Sidebar navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('navigates to all pages via sidebar', async ({ page }) => {
    await page.getByRole('button', { name: 'Skills' }).click()
    await expect(page).toHaveURL('/skills')
    await expect(page.getByRole('heading', { name: 'Skills' })).toBeVisible()

    await page.getByRole('button', { name: 'Projects' }).click()
    await expect(page).toHaveURL('/projects')
    await expect(page.getByRole('heading', { name: 'Projects' })).toBeVisible()

    await page.getByRole('button', { name: 'Experience' }).click()
    await expect(page).toHaveURL('/experience')
    await expect(page.getByRole('heading', { name: 'Experience' })).toBeVisible()

    await page.getByRole('button', { name: 'Contact' }).click()
    await expect(page).toHaveURL('/contact')
    await expect(page.getByRole('heading', { name: 'Contact' })).toBeVisible()
  })

  test('direct URL refresh returns 200 (SPA fallback)', async ({ page }) => {
    await page.goto('/projects')
    await page.reload()
    await expect(page.getByRole('heading', { name: 'Projects' })).toBeVisible()
  })

  test('opens mobile drawer and closes it', async ({ page }) => {
    await page.setViewportSize({ width: 500, height: 800 })
    await page.getByRole('button', { name: 'Open navigation' }).click()
    await expect(page.getByRole('button', { name: 'About' })).toBeVisible()
    await page.getByRole('button', { name: 'About' }).click()
    await expect(page.getByRole('button', { name: 'Open navigation' })).toBeVisible()
  })
})
