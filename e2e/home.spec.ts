import { test, expect } from '@playwright/test'

test.describe('Home Page E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test.describe('Initial Load', () => {
    test('should load the home page successfully', async ({ page }) => {
      await expect(page).toHaveTitle(/Application/)
    })

    test('should display the main heading', async ({ page }) => {
      const heading = page.getByRole('heading', { level: 1 })
      await expect(heading).toBeVisible()
      await expect(heading).toHaveText('Welcome to Application')
    })

    test('should display the description', async ({ page }) => {
      const description = page.getByText('A fullstack web application')
      await expect(description).toBeVisible()
    })

    test('should have no console errors', async ({ page }) => {
      const errors: string[] = []
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          errors.push(msg.text())
        }
      })

      await page.waitForLoadState('networkidle')
      expect(errors).toHaveLength(0)
    })
  })

  test.describe('Visual Rendering', () => {
    test('should render main container with correct styling', async ({ page }) => {
      const main = page.locator('main')
      await expect(main).toBeVisible()
      await expect(main).toHaveClass(/flex/)
      await expect(main).toHaveClass(/min-h-screen/)
    })

    test('should center content vertically and horizontally', async ({ page }) => {
      const main = page.locator('main')
      await expect(main).toHaveClass(/items-center/)
      await expect(main).toHaveClass(/justify-center/)
    })

    test('should have proper spacing', async ({ page }) => {
      const main = page.locator('main')
      await expect(main).toHaveClass(/p-24/)
    })
  })

  test.describe('Responsive Design', () => {
    test('should render correctly on desktop (1920x1080)', async ({ page }) => {
      await page.setViewportSize({ width: 1920, height: 1080 })

      const heading = page.getByRole('heading', { level: 1 })
      await expect(heading).toBeVisible()

      const description = page.getByText('A fullstack web application')
      await expect(description).toBeVisible()
    })

    test('should render correctly on tablet (768x1024)', async ({ page }) => {
      await page.setViewportSize({ width: 768, height: 1024 })

      const heading = page.getByRole('heading', { level: 1 })
      await expect(heading).toBeVisible()

      const description = page.getByText('A fullstack web application')
      await expect(description).toBeVisible()
    })

    test('should render correctly on mobile (375x667)', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 })

      const heading = page.getByRole('heading', { level: 1 })
      await expect(heading).toBeVisible()

      const description = page.getByText('A fullstack web application')
      await expect(description).toBeVisible()
    })
  })

  test.describe('Accessibility', () => {
    test('should have proper semantic HTML', async ({ page }) => {
      const main = page.locator('main')
      await expect(main).toBeVisible()

      const heading = page.getByRole('heading', { level: 1 })
      await expect(heading).toBeVisible()
    })

    test('should be keyboard navigable', async ({ page }) => {
      await page.keyboard.press('Tab')
      // Since there are no interactive elements, this just verifies no errors occur
      await expect(page.getByRole('heading')).toBeVisible()
    })

    test('should have proper document lang attribute', async ({ page }) => {
      const html = page.locator('html')
      await expect(html).toHaveAttribute('lang', 'en')
    })
  })

  test.describe('Performance', () => {
    test('should load within acceptable time', async ({ page }) => {
      const startTime = Date.now()
      await page.goto('/')
      await page.waitForLoadState('domcontentloaded')
      const loadTime = Date.now() - startTime

      // Should load in less than 3 seconds
      expect(loadTime).toBeLessThan(3000)
    })

    test('should not have layout shifts', async ({ page }) => {
      await page.goto('/')
      await page.waitForLoadState('networkidle')

      const heading = page.getByRole('heading', { level: 1 })
      const initialPosition = await heading.boundingBox()

      await page.waitForTimeout(1000)

      const finalPosition = await heading.boundingBox()
      expect(initialPosition).toEqual(finalPosition)
    })
  })

  test.describe('SEO', () => {
    test('should have proper page title', async ({ page }) => {
      await expect(page).toHaveTitle(/Application/)
    })

    test('should have meta description', async ({ page }) => {
      const metaDescription = page.locator('meta[name="description"]')
      const content = await metaDescription.getAttribute('content')
      expect(content).toBeTruthy()
      expect(content).toContain('web application')
    })
  })

  test.describe('Browser Compatibility', () => {
    test('should handle page refresh', async ({ page }) => {
      await page.reload()

      const heading = page.getByRole('heading', { level: 1 })
      await expect(heading).toBeVisible()
      await expect(heading).toHaveText('Welcome to Application')
    })

    test('should handle browser back/forward', async ({ page }) => {
      // Navigate away
      await page.goto('/about', { waitUntil: 'domcontentloaded' }).catch(() => {
        // 404 is expected, we're just testing navigation
      })

      // Go back
      await page.goBack()

      const heading = page.getByRole('heading', { level: 1 })
      await expect(heading).toBeVisible()
    })
  })

  test.describe('Error Handling', () => {
    test('should not display error messages on successful load', async ({ page }) => {
      const errorText = page.getByText(/error/i)
      await expect(errorText).not.toBeVisible()
    })

    test('should handle network conditions gracefully', async ({ page }) => {
      // This test verifies the page loads correctly under normal conditions
      await page.waitForLoadState('networkidle')

      const heading = page.getByRole('heading', { level: 1 })
      await expect(heading).toBeVisible()
    })
  })

  test.describe('Content Validation', () => {
    test('should display exact welcome message', async ({ page }) => {
      const heading = page.getByRole('heading', { level: 1 })
      await expect(heading).toHaveText('Welcome to Application')
    })

    test('should display exact description', async ({ page }) => {
      const description = page.getByText('A fullstack web application')
      await expect(description).toHaveText('A fullstack web application')
    })

    test('should not contain placeholder text', async ({ page }) => {
      const content = await page.content()
      expect(content).not.toContain('TODO')
      expect(content).not.toContain('Lorem ipsum')
      expect(content).not.toContain('Coming soon')
    })
  })
})
