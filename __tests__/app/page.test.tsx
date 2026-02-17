import { render, screen } from '@testing-library/react'
import Home from '@/app/page'

describe('Home Page', () => {
  it('renders the welcome heading', () => {
    render(<Home />)
    const heading = screen.getByRole('heading', { name: /welcome to application/i })
    expect(heading).toBeInTheDocument()
  })

  it('renders the description text', () => {
    render(<Home />)
    const description = screen.getByText(/a fullstack web application/i)
    expect(description).toBeInTheDocument()
  })

  it('has correct main container structure', () => {
    const { container } = render(<Home />)
    const main = container.querySelector('main')
    expect(main).toHaveClass('flex', 'min-h-screen', 'flex-col', 'items-center', 'justify-center', 'p-24')
  })

  it('heading has correct styling classes', () => {
    render(<Home />)
    const heading = screen.getByRole('heading', { name: /welcome to application/i })
    expect(heading).toHaveClass('text-4xl', 'font-bold', 'text-center', 'mb-8')
  })

  it('description has correct styling classes', () => {
    render(<Home />)
    const description = screen.getByText(/a fullstack web application/i)
    expect(description).toHaveClass('text-center', 'text-xl')
  })

  it('renders without crashing', () => {
    const { container } = render(<Home />)
    expect(container).toBeTruthy()
  })

  it('main element is present', () => {
    const { container } = render(<Home />)
    const main = container.querySelector('main')
    expect(main).toBeInTheDocument()
  })

  it('content container has proper width classes', () => {
    const { container } = render(<Home />)
    const contentDiv = container.querySelector('.max-w-5xl')
    expect(contentDiv).toBeInTheDocument()
    expect(contentDiv).toHaveClass('w-full')
  })
})
