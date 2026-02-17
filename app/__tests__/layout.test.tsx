import { render, screen } from '@testing-library/react'
import RootLayout, { metadata } from '../layout'

// Mock Next.js font
jest.mock('next/font/google', () => ({
  Inter: () => ({
    className: 'mocked-inter-font',
  }),
}))

describe('RootLayout', () => {
  describe('Rendering', () => {
    it('should render children within html and body tags', () => {
      render(
        <RootLayout>
          <div data-testid="test-child">Test Content</div>
        </RootLayout>
      )

      expect(screen.getByTestId('test-child')).toBeInTheDocument()
      expect(screen.getByText('Test Content')).toBeInTheDocument()
    })

    it('should render the html element with lang attribute', () => {
      const { container } = render(
        <RootLayout>
          <div>Content</div>
        </RootLayout>
      )

      const html = container.querySelector('html')
      expect(html).toBeInTheDocument()
      expect(html).toHaveAttribute('lang', 'en')
    })

    it('should render the body element', () => {
      const { container } = render(
        <RootLayout>
          <div>Content</div>
        </RootLayout>
      )

      const body = container.querySelector('body')
      expect(body).toBeInTheDocument()
    })
  })

  describe('Font Application', () => {
    it('should apply Inter font className to body', () => {
      const { container } = render(
        <RootLayout>
          <div>Content</div>
        </RootLayout>
      )

      const body = container.querySelector('body')
      expect(body).toHaveClass('mocked-inter-font')
    })
  })

  describe('Children Rendering', () => {
    it('should render single child component', () => {
      render(
        <RootLayout>
          <div data-testid="single-child">Single Child</div>
        </RootLayout>
      )

      expect(screen.getByTestId('single-child')).toBeInTheDocument()
    })

    it('should render multiple children', () => {
      render(
        <RootLayout>
          <>
            <div data-testid="child-1">Child 1</div>
            <div data-testid="child-2">Child 2</div>
            <div data-testid="child-3">Child 3</div>
          </>
        </RootLayout>
      )

      expect(screen.getByTestId('child-1')).toBeInTheDocument()
      expect(screen.getByTestId('child-2')).toBeInTheDocument()
      expect(screen.getByTestId('child-3')).toBeInTheDocument()
    })

    it('should render complex nested children', () => {
      render(
        <RootLayout>
          <div>
            <header data-testid="header">Header</header>
            <main data-testid="main">Main Content</main>
            <footer data-testid="footer">Footer</footer>
          </div>
        </RootLayout>
      )

      expect(screen.getByTestId('header')).toBeInTheDocument()
      expect(screen.getByTestId('main')).toBeInTheDocument()
      expect(screen.getByTestId('footer')).toBeInTheDocument()
    })
  })

  describe('Accessibility', () => {
    it('should have proper lang attribute for screen readers', () => {
      const { container } = render(
        <RootLayout>
          <div>Content</div>
        </RootLayout>
      )

      const html = container.querySelector('html')
      expect(html).toHaveAttribute('lang', 'en')
    })

    it('should render semantic HTML structure', () => {
      const { container } = render(
        <RootLayout>
          <main>Main Content</main>
        </RootLayout>
      )

      const html = container.querySelector('html')
      const body = container.querySelector('body')
      const main = container.querySelector('main')

      expect(html).toBeInTheDocument()
      expect(body).toBeInTheDocument()
      expect(main).toBeInTheDocument()
    })
  })

  describe('Edge Cases', () => {
    it('should handle empty children', () => {
      render(
        <RootLayout>
          <></>
        </RootLayout>
      )

      const { container } = render(
        <RootLayout>
          <></>
        </RootLayout>
      )

      const body = container.querySelector('body')
      expect(body).toBeInTheDocument()
    })

    it('should handle text-only children', () => {
      render(
        <RootLayout>
          <>Plain text content</>
        </RootLayout>
      )

      expect(screen.getByText('Plain text content')).toBeInTheDocument()
    })

    it('should re-render correctly with different children', () => {
      const { rerender } = render(
        <RootLayout>
          <div data-testid="first">First</div>
        </RootLayout>
      )

      expect(screen.getByTestId('first')).toBeInTheDocument()

      rerender(
        <RootLayout>
          <div data-testid="second">Second</div>
        </RootLayout>
      )

      expect(screen.queryByTestId('first')).not.toBeInTheDocument()
      expect(screen.getByTestId('second')).toBeInTheDocument()
    })
  })

  describe('Snapshot Testing', () => {
    it('should match snapshot', () => {
      const { container } = render(
        <RootLayout>
          <div>Test Content</div>
        </RootLayout>
      )

      expect(container.firstChild).toMatchSnapshot()
    })
  })
})

describe('Metadata', () => {
  it('should have correct title', () => {
    expect(metadata.title).toBe('Application')
  })

  it('should have correct description', () => {
    expect(metadata.description).toBe('A web application')
  })

  it('should be a valid Metadata object', () => {
    expect(metadata).toHaveProperty('title')
    expect(metadata).toHaveProperty('description')
  })

  it('should have title as string type', () => {
    expect(typeof metadata.title).toBe('string')
  })

  it('should have description as string type', () => {
    expect(typeof metadata.description).toBe('string')
  })

  it('should not have empty strings', () => {
    expect(metadata.title).not.toBe('')
    expect(metadata.description).not.toBe('')
  })
})
