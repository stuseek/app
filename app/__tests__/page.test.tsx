import { render, screen } from '@testing-library/react'
import Home from '../page'

describe('Home Page', () => {
  describe('Rendering', () => {
    it('should render the main container', () => {
      render(<Home />)
      const main = screen.getByRole('main')
      expect(main).toBeInTheDocument()
      expect(main).toHaveClass('flex', 'min-h-screen', 'flex-col', 'items-center', 'justify-center', 'p-24')
    })

    it('should render the welcome heading', () => {
      render(<Home />)
      const heading = screen.getByRole('heading', { level: 1 })
      expect(heading).toBeInTheDocument()
      expect(heading).toHaveTextContent('Welcome to Application')
    })

    it('should render the description text', () => {
      render(<Home />)
      const description = screen.getByText('A fullstack web application')
      expect(description).toBeInTheDocument()
    })
  })

  describe('Styling', () => {
    it('should apply correct classes to the heading', () => {
      render(<Home />)
      const heading = screen.getByRole('heading', { level: 1 })
      expect(heading).toHaveClass('text-4xl', 'font-bold', 'text-center', 'mb-8')
    })

    it('should apply correct classes to the description', () => {
      render(<Home />)
      const description = screen.getByText('A fullstack web application')
      expect(description).toHaveClass('text-center', 'text-xl')
    })

    it('should have a container with proper styling', () => {
      render(<Home />)
      const main = screen.getByRole('main')
      const container = main.querySelector('.z-10')
      expect(container).toBeInTheDocument()
      expect(container).toHaveClass('z-10', 'max-w-5xl', 'w-full', 'items-center', 'justify-between', 'font-mono', 'text-sm')
    })
  })

  describe('Accessibility', () => {
    it('should have proper semantic HTML structure', () => {
      render(<Home />)
      const main = screen.getByRole('main')
      const heading = screen.getByRole('heading', { level: 1 })

      expect(main).toBeInTheDocument()
      expect(heading).toBeInTheDocument()
    })

    it('should render heading with accessible text', () => {
      render(<Home />)
      const heading = screen.getByRole('heading', { name: /welcome to application/i })
      expect(heading).toBeInTheDocument()
    })
  })

  describe('Content Validation', () => {
    it('should display the correct title text', () => {
      render(<Home />)
      expect(screen.getByText(/Welcome to Application/i)).toBeInTheDocument()
    })

    it('should display the correct description text', () => {
      render(<Home />)
      expect(screen.getByText(/A fullstack web application/i)).toBeInTheDocument()
    })

    it('should not contain any error messages', () => {
      render(<Home />)
      expect(screen.queryByText(/error/i)).not.toBeInTheDocument()
      expect(screen.queryByText(/not found/i)).not.toBeInTheDocument()
    })
  })

  describe('Layout Structure', () => {
    it('should render content within a centered flex container', () => {
      const { container } = render(<Home />)
      const main = container.querySelector('main')
      expect(main).toHaveClass('flex', 'items-center', 'justify-center')
    })

    it('should have minimum full screen height', () => {
      const { container } = render(<Home />)
      const main = container.querySelector('main')
      expect(main).toHaveClass('min-h-screen')
    })

    it('should apply proper padding', () => {
      const { container } = render(<Home />)
      const main = container.querySelector('main')
      expect(main).toHaveClass('p-24')
    })
  })

  describe('Edge Cases', () => {
    it('should render correctly when mounted multiple times', () => {
      const { unmount } = render(<Home />)
      unmount()

      render(<Home />)
      expect(screen.getByText('Welcome to Application')).toBeInTheDocument()
    })

    it('should maintain structure after re-render', () => {
      const { rerender } = render(<Home />)
      rerender(<Home />)

      expect(screen.getByRole('main')).toBeInTheDocument()
      expect(screen.getByRole('heading')).toBeInTheDocument()
    })
  })

  describe('Snapshot Testing', () => {
    it('should match snapshot', () => {
      const { container } = render(<Home />)
      expect(container.firstChild).toMatchSnapshot()
    })
  })
})
