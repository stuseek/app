import { render, screen } from '@testing-library/react'
import Home from '@/app/page'
import RootLayout from '@/app/layout'

describe('Edge Cases and Boundary Conditions', () => {
  describe('Layout Edge Cases', () => {
    it('handles empty children gracefully', () => {
      const { container } = render(
        <RootLayout>
          <></>
        </RootLayout>
      )
      const body = container.querySelector('body')
      expect(body).toBeInTheDocument()
    })

    it('handles null children without crashing', () => {
      const { container } = render(
        <RootLayout>
          {null as any}
        </RootLayout>
      )
      expect(container).toBeInTheDocument()
    })

    it('handles undefined children without crashing', () => {
      const { container } = render(
        <RootLayout>
          {undefined as any}
        </RootLayout>
      )
      expect(container).toBeInTheDocument()
    })

    it('handles deeply nested children', () => {
      const { getByTestId } = render(
        <RootLayout>
          <div>
            <div>
              <div>
                <div data-testid="deep-child">Deep Content</div>
              </div>
            </div>
          </div>
        </RootLayout>
      )
      expect(getByTestId('deep-child')).toBeInTheDocument()
    })

    it('handles large text content in children', () => {
      const largeText = 'A'.repeat(10000)
      const { container } = render(
        <RootLayout>
          <div>{largeText}</div>
        </RootLayout>
      )
      expect(container.textContent).toContain('A')
    })
  })

  describe('Home Page Edge Cases', () => {
    it('renders consistently on multiple mounts', () => {
      const { unmount: unmount1 } = render(<Home />)
      unmount1()

      const { getByRole } = render(<Home />)
      expect(getByRole('heading')).toBeInTheDocument()
    })

    it('maintains structure after re-render', () => {
      const { rerender, container } = render(<Home />)
      const initialMain = container.querySelector('main')

      rerender(<Home />)
      const rerenderedMain = container.querySelector('main')

      expect(rerenderedMain).toBeTruthy()
      expect(rerenderedMain?.className).toBe(initialMain?.className)
    })

    it('renders correctly in different viewport sizes', () => {
      const { container } = render(<Home />)
      const main = container.querySelector('main')

      // Check responsive classes are present
      expect(main).toHaveClass('min-h-screen')
      expect(main).toHaveClass('flex-col')
    })
  })

  describe('Text Content Validation', () => {
    it('heading text is properly formatted', () => {
      render(<Home />)
      const heading = screen.getByRole('heading')
      expect(heading.textContent).toBe('Welcome to Application')
      expect(heading.textContent?.trim()).toBeTruthy()
    })

    it('description text has no extra whitespace', () => {
      render(<Home />)
      const description = screen.getByText(/a fullstack web application/i)
      expect(description.textContent).toBe('A fullstack web application')
    })

    it('all text content is readable', () => {
      const { container } = render(<Home />)
      const allText = container.textContent || ''
      expect(allText.length).toBeGreaterThan(0)
      expect(allText).not.toMatch(/undefined|null|\[object Object\]/)
    })
  })

  describe('DOM Structure Validation', () => {
    it('has single main element', () => {
      const { container } = render(<Home />)
      const mains = container.querySelectorAll('main')
      expect(mains).toHaveLength(1)
    })

    it('has single h1 element', () => {
      const { container } = render(<Home />)
      const h1s = container.querySelectorAll('h1')
      expect(h1s).toHaveLength(1)
    })

    it('content wrapper has correct nesting', () => {
      const { container } = render(<Home />)
      const main = container.querySelector('main')
      const contentDiv = main?.querySelector('.max-w-5xl')
      expect(contentDiv).toBeInTheDocument()
      expect(main).toContainElement(contentDiv)
    })
  })
})
