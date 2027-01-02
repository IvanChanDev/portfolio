import { test, expect } from '@playwright/test'
import { fetchPortfolioData } from '../helpers/portfolio'

let portfolioData: Awaited<ReturnType<typeof fetchPortfolioData>>

test.beforeAll(async () => {
  portfolioData = await fetchPortfolioData()
})

test.describe('Projects table', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/projects')
    // Zustand persists projectSearch across navigations; clear it for isolation
    await page.getByPlaceholder('Search projects, stack, type…').fill('')
  })

  test('renders table with sortable headers', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Projects' })).toBeVisible()
    await expect(page.getByRole('columnheader', { name: 'Project' })).toBeVisible()
    await expect(page.getByRole('columnheader', { name: 'Tech Stack' })).toBeVisible()
    await expect(page.getByRole('columnheader', { name: 'Type' })).toBeVisible()
    await expect(page.getByRole('columnheader', { name: 'Year' })).toBeVisible()
  })

  test('renders each project row from portfolio data', async ({ page }) => {
    for (const project of portfolioData.projects.slice(0, 3)) {
      await expect(page.getByText(project.title)).toBeVisible()
      await expect(page.getByText(project.type).first()).toBeVisible()
      await expect(page.getByText(String(project.year)).first()).toBeVisible()
    }
  })

  test('search filters project rows', async ({ page }) => {
    const project = portfolioData.projects[0]
    await page.getByPlaceholder('Search projects, stack, type…').fill(project.title)
    await expect(page.getByRole('row', { name: project.title })).toBeVisible()
    if (portfolioData.projects.length > 1) {
      await expect(page.getByRole('row', { name: portfolioData.projects[1].title })).toBeHidden()
    }
  })

  test('opens GitHub link in new tab', async ({ page }) => {
    const project = portfolioData.projects.find((p) => p.github)
    if (!project) {
      test.skip(true, 'No project has a GitHub link')
      return
    }
    await page.getByPlaceholder('Search projects, stack, type…').fill(project.title)
    const [newPage] = await Promise.all([
      page.context().waitForEvent('page'),
      page.getByRole('link', { name: `${project.title} on GitHub` }).click(),
    ])
    await newPage.waitForLoadState()
    await expect(newPage).toHaveURL(project.github)
  })

  test('opens live link in new tab', async ({ page }) => {
    const project = portfolioData.projects.find((p) => p.live)
    if (!project) {
      test.skip(true, 'No project has a live link')
      return
    }
    await page.getByPlaceholder('Search projects, stack, type…').fill(project.title)
    const [newPage] = await Promise.all([
      page.context().waitForEvent('page'),
      page.getByRole('link', { name: `${project.title} live demo` }).click(),
    ])
    await newPage.waitForLoadState()
    await expect(newPage).toHaveURL(project.live)
  })

  test('hides link buttons for projects without them', async ({ page }) => {
    const withoutGithub = portfolioData.projects.find((p) => !p.github)
    if (withoutGithub) {
      await page.getByPlaceholder('Search projects, stack, type…').fill(withoutGithub.title)
      await expect(
        page.getByRole('link', { name: `${withoutGithub.title} on GitHub` }),
      ).toHaveCount(0)
    }
    const withoutLive = portfolioData.projects.find((p) => !p.live)
    if (withoutLive) {
      await page.getByPlaceholder('Search projects, stack, type…').fill(withoutLive.title)
      await expect(
        page.getByRole('link', { name: `${withoutLive.title} live demo` }),
      ).toHaveCount(0)
    }
  })

  test('pagination controls work', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Next' })).toBeVisible()
    await page.getByRole('button', { name: 'Next' }).click()
    await expect(page.getByText(/Page 2 of/)).toBeVisible()
    await page.getByRole('button', { name: 'Previous' }).click()
    await expect(page.getByText(/Page 1 of/)).toBeVisible()
  })
})
