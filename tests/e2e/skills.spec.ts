import { test, expect } from '@playwright/test'
import { fetchPortfolioData } from '../helpers/portfolio'

let portfolioData: Awaited<ReturnType<typeof fetchPortfolioData>>

test.beforeAll(async () => {
  portfolioData = await fetchPortfolioData()
})

const categories = () => [...new Set(portfolioData.skills.map((s) => s.category))]

test.describe('Skills page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/skills')
  })

  test('renders skill cards grouped by category', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Skills' })).toBeVisible()
    for (const category of categories()) {
      await expect(page.getByRole('button', { name: category })).toBeVisible()
    }
    for (const skill of portfolioData.skills.slice(0, 4)) {
      await expect(page.getByText(skill.name)).toBeVisible()
    }
  })

  test('category filter chips are clickable', async ({ page }) => {
    const backend = categories().find((c) => c === 'Backend')
    if (backend) {
      await page.getByRole('button', { name: backend }).click()
      const frontendSkills = portfolioData.skills.filter((s) => s.category === 'Frontend')
      for (const skill of frontendSkills.slice(0, 2)) {
        await expect(page.getByText(skill.name)).toBeHidden()
      }
      const backendSkills = portfolioData.skills.filter((s) => s.category === 'Backend')
      for (const skill of backendSkills.slice(0, 2)) {
        await expect(page.getByText(skill.name)).toBeVisible()
      }
    }
  })

  test('shows skill proficiency bar', async ({ page }) => {
    const firstSkill = portfolioData.skills[0]
    await expect(page.getByText(firstSkill.name)).toBeVisible()
    await expect(
      page.getByRole('progressbar', { name: new RegExp(`${firstSkill.name} proficiency`) }),
    ).toBeVisible()
  })
})
