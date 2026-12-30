import { test, expect } from '@playwright/test'
import { fetchPortfolioData } from '../helpers/portfolio'

let portfolioData: Awaited<ReturnType<typeof fetchPortfolioData>>

test.beforeAll(async () => {
  portfolioData = await fetchPortfolioData()
})

const personal = () => portfolioData.personal

test.describe('Contact page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/contact')
  })

  test('renders form fields', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Contact' })).toBeVisible()
    await expect(page.getByLabel('Your name')).toBeVisible()
    await expect(page.getByLabel('Your email')).toBeVisible()
    await expect(page.getByLabel('Message')).toBeVisible()
  })

  test('shows validation errors on empty submit', async ({ page }) => {
    await page.getByRole('button', { name: 'Send Message' }).click()
    await expect(page.getByText('Name is required')).toBeVisible()
    await expect(page.getByText('Email is required')).toBeVisible()
    await expect(page.getByText('Message is required')).toBeVisible()
  })

  test('shows invalid email error', async ({ page }) => {
    await page.getByLabel('Your email').fill('not-an-email')
    await page.getByRole('button', { name: 'Send Message' }).click()
    await expect(page.getByText('Enter a valid email address')).toBeVisible()
  })

  test('displays mailto address at personal email', async ({ page }) => {
    await expect(page.getByRole('link', { name: personal().email })).toHaveAttribute(
      'href',
      `mailto:${personal().email}`,
    )
  })

  test('displays socials from portfolio data', async ({ page }) => {
    for (const social of personal().socials) {
      await expect(page.getByRole('link', { name: social.label })).toHaveAttribute(
        'href',
        social.url,
      )
    }
  })
})
