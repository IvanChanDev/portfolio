import { test, expect } from '@playwright/test'
import { fetchPortfolioData } from '../helpers/portfolio'

let portfolioData: Awaited<ReturnType<typeof fetchPortfolioData>>

test.beforeAll(async () => {
  portfolioData = await fetchPortfolioData()
})

test.describe('Experience timeline', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/experience')
  })

  test('renders timeline entries from portfolio data', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Experience' })).toBeVisible()
    for (const entry of portfolioData.experience) {
      await expect(page.getByText(entry.role).first()).toBeVisible()
      await expect(page.getByText(entry.company)).toBeVisible()
      await expect(page.getByText(`${entry.startDate} — ${entry.endDate}`)).toBeVisible()
    }
  })

  test('renders skill tags per entry', async ({ page }) => {
    const firstEntry = portfolioData.experience[0]
    await page.getByText(firstEntry.company).first().scrollIntoViewIfNeeded()
    for (const skill of firstEntry.skills) {
      await expect(page.getByText(skill, { exact: true })).toBeVisible()
    }
  })

  test('lists achievements as bullet points', async ({ page }) => {
    const firstEntry = portfolioData.experience[0]
    await expect(page.getByText(firstEntry.achievements[0])).toBeVisible()
  })

  test('displays skill tags in different colors', async ({ page }) => {
    const firstEntry = portfolioData.experience[0]
    await page.getByText(firstEntry.company).first().scrollIntoViewIfNeeded()
    const chips = page
      .locator('.MuiChip-root')
      .filter({ hasText: new RegExp(firstEntry.skills.join('|')) })
    const colors = await chips.all().then((els) =>
      Promise.all(els.map((el) => el.evaluate((e) => getComputedStyle(e).color))),
    )
    expect(new Set(colors).size).toBeGreaterThan(1)
  })
})
