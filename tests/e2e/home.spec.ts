import { test, expect } from '@playwright/test'
import { fetchPortfolioData } from '../helpers/portfolio'

let portfolioData: Awaited<ReturnType<typeof fetchPortfolioData>>

test.beforeAll(async () => {
  portfolioData = await fetchPortfolioData()
})

const personal = () => portfolioData.personal
const stats = () => portfolioData.personal.stats

test.describe('About / home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('renders hero with name and role', async ({ page }) => {
    await expect(page.getByRole('heading', { name: personal().name, level: 3 })).toBeVisible()
    await expect(page.getByText(personal().role, { exact: true }).first()).toBeVisible()
  })

  test('renders stat cards from portfolio data', async ({ page }) => {
    await expect(page.getByText(stats()[0].label)).toBeVisible()
    await expect(page.getByText(stats()[0].value)).toBeVisible()
    await expect(page.getByText(stats()[1].label)).toBeVisible()
    await expect(page.getByText(stats()[1].value)).toBeVisible()
  })

  test('has navigate-to-projects and navigate-to-contact buttons', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'View Projects' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Get in Touch' })).toBeVisible()
  })

  test('mailto icon button points at personal email', async ({ page }) => {
    const email = page.getByRole('link', { name: 'Email', exact: true }).first()
    await expect(email).toHaveAttribute('href', `mailto:${personal().email}`)
  })

  test('social links point at personal profiles', async ({ page }) => {
    for (const social of personal().socials) {
      await expect(page.getByRole('link', { name: social.label })).toHaveAttribute(
        'href',
        social.url,
      )
    }
  })
})
