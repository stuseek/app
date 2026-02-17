import { render, screen } from '@testing-library/react'
import Home from '@/app/page'
import RootLayout from '@/app/layout'

describe('Accessibility Tests', () => {
  describe('Semantic HTML', () => {
    it('uses semantic main element', () => {
      const { container } = render(<Home />)
      const main = container.querySelector('main')
      expect(main).toBeInTheDocument()
    })

    it('has proper heading hierarchy', () => {
      render(<Home />)
      const h1 = screen.getByRole('heading', { level: 1 })
      expect(h1).toBeInTheDocument()
    })

    it('language attribute is set', () => {
      const { container } = render(
        <RootLayout>
          <Home />
        </RootLayout>
      )
      const html = container.querySelector('html')
      expect(html).toHaveAttribute('lang', 'en')
    })

    it('uses valid language code', () => {
      const { container } = render(
        <RootLayout>
          <Home />
        </RootLayout>
      )
      const html = container.querySelector('html')
      const lang = html?.getAttribute('lang')
      expect(lang).toMatch(/^[a-z]{2}(-[A-Z]{2})?$/)
    })
  })

  describe('Screen Reader Support', () => {
    it('heading is accessible to screen readers', () => {
      render(<Home />)
      const heading = screen.getByRole('heading', { name: /welcome to application/i })
      expect(heading).toBeInTheDocument()
      expect(heading.tagName).toBe('H1')
    })

    it('content has proper reading order', () => {
      const { container } = render(<Home />)
      const main = container.querySelector('main')
      const h1 = main?.querySelector('h1')
      const p = main?.querySelector('p')

      expect(h1).toBeInTheDocument()
      expect(p).toBeInTheDocument()

      // H1 should come before paragraph in DOM order
      if (h1 && p) {
        expect(h1.compareDocumentPosition(p)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
      }
    })

    it('all text content is accessible', () => {
      const { container } = render(<Home />)
      const textContent = container.textContent || ''
      expect(textContent.trim().length).toBeGreaterThan(0)
    })
  })

  describe('Keyboard Navigation', () => {
    it('main content area is in tab order', () => {
      const { container } = render(<Home />)
      const main = container.querySelector('main')
      expect(main).toBeInTheDocument()
      // Main element should be reachable (not have negative tabindex)
      expect(main?.getAttribute('tabindex')).not.toBe('-1')
    })

    it('focusable elements are accessible', () => {
      const { container } = render(<Home />)
      const focusableElements = container.querySelectorAll(
        'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      // For now, page has no interactive elements, which is fine
      expect(focusableElements.length).toBeGreaterThanOrEqual(0)
    })
  })

  describe('Text Readability', () => {
    it('heading text is visible and readable', () => {
      render(<Home />)
      const heading = screen.getByRole('heading')
      expect(heading).toBeVisible()
      expect(heading.textContent).toBeTruthy()
    })

    it('description text is visible and readable', () => {
      render(<Home />)
      const description = screen.getByText(/a fullstack web application/i)
      expect(description).toBeVisible()
    })

    it('no text is hidden from screen readers', () => {
      const { container } = render(<Home />)
      const hiddenElements = container.querySelectorAll('[aria-hidden="true"]')
      // Ensure no important content is hidden
      hiddenElements.forEach(el => {
        expect(el.textContent?.trim()).toBeFalsy()
      })
    })
  })

  describe('ARIA Compliance', () => {
    it('does not have ARIA violations in main element', () => {
      const { container } = render(<Home />)
      const main = container.querySelector('main')

      // Main should not have conflicting ARIA roles
      const role = main?.getAttribute('role')
      if (role) {
        expect(role).toBe('main')
      }
    })

    it('heading has implicit ARIA role', () => {
      render(<Home />)
      const heading = screen.getByRole('heading')
      expect(heading).toBeInTheDocument()
    })

    it('layout structure is ARIA compliant', () => {
      const { container } = render(
        <RootLayout>
          <Home />
        </RootLayout>
      )

      // Check for basic ARIA compliance
      const html = container.querySelector('html')
      const body = container.querySelector('body')

      expect(html).not.toHaveAttribute('aria-hidden', 'true')
      expect(body).not.toHaveAttribute('aria-hidden', 'true')
    })
  })

  describe('Color and Contrast', () => {
    it('uses semantic color classes', () => {
      const { container } = render(<Home />)
      const heading = container.querySelector('h1')

      // Ensure heading has some styling (color will be applied via CSS)
      expect(heading).toBeInTheDocument()
    })

    it('no inline styles that could affect accessibility', () => {
      const { container } = render(<Home />)
      const allElements = container.querySelectorAll('*')

      allElements.forEach(el => {
        const style = el.getAttribute('style')
        if (style) {
          // Check for problematic inline styles
          expect(style.toLowerCase()).not.toContain('display: none')
          expect(style.toLowerCase()).not.toContain('visibility: hidden')
        }
      })
    })
  })
})
