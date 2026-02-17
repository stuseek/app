import { render, screen } from '@testing-library/react'
import RootLayout from '@/app/layout'
import Home from '@/app/page'

describe('Application Integration Tests', () => {
  describe('Full Page Render', () => {
    it('renders complete application with layout and home page', () => {
      render(
        <RootLayout>
          <Home />
        </RootLayout>
      )

      expect(screen.getByRole('heading', { name: /welcome to application/i })).toBeInTheDocument()
      expect(screen.getByText(/a fullstack web application/i)).toBeInTheDocument()
    })

    it('maintains consistent styling across layout and page', () => {
      const { container } = render(
        <RootLayout>
          <Home />
        </RootLayout>
      )

      const html = container.querySelector('html')
      const body = container.querySelector('body')
      const main = container.querySelector('main')

      expect(html).toHaveAttribute('lang', 'en')
      expect(body).toBeInTheDocument()
      expect(main).toHaveClass('flex', 'min-h-screen')
    })

    it('renders nested content structure correctly', () => {
      const { container } = render(
        <RootLayout>
          <Home />
        </RootLayout>
      )

      const html = container.querySelector('html')
      const body = html?.querySelector('body')
      const main = body?.querySelector('main')

      expect(html).toContainElement(body)
      expect(body).toContainElement(main)
      expect(main).toBeInTheDocument()
    })
  })

  describe('Accessibility', () => {
    it('has proper heading hierarchy', () => {
      render(
        <RootLayout>
          <Home />
        </RootLayout>
      )

      const h1 = screen.getByRole('heading', { level: 1 })
      expect(h1).toBeInTheDocument()
    })

    it('has semantic HTML structure', () => {
      const { container } = render(
        <RootLayout>
          <Home />
        </RootLayout>
      )

      const main = container.querySelector('main')
      const html = container.querySelector('html')
      const body = container.querySelector('body')

      expect(html).toBeInTheDocument()
      expect(body).toBeInTheDocument()
      expect(main).toBeInTheDocument()
    })

    it('lang attribute is set for screen readers', () => {
      const { container } = render(
        <RootLayout>
          <Home />
        </RootLayout>
      )

      const html = container.querySelector('html')
      expect(html).toHaveAttribute('lang', 'en')
    })
  })

  describe('Responsive Design', () => {
    it('has mobile-friendly padding classes', () => {
      const { container } = render(<Home />)
      const main = container.querySelector('main')
      expect(main).toHaveClass('p-24')
    })

    it('uses flexbox for responsive layout', () => {
      const { container } = render(<Home />)
      const main = container.querySelector('main')
      expect(main).toHaveClass('flex', 'flex-col')
    })

    it('centers content horizontally and vertically', () => {
      const { container } = render(<Home />)
      const main = container.querySelector('main')
      expect(main).toHaveClass('items-center', 'justify-center')
    })
  })
})
