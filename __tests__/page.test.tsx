import { render, screen } from '@testing-library/react'
import Home from '../app/page'

describe('Home Page', () => {
  it('renders the welcome heading', () => {
    render(<Home />)
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toBeInTheDocument()
    expect(heading).toHaveTextContent('Welcome to Application')
  })

  it('renders the description text', () => {
    render(<Home />)
    expect(screen.getByText('A fullstack web application')).toBeInTheDocument()
  })

  it('renders a main element', () => {
    render(<Home />)
    expect(screen.getByRole('main')).toBeInTheDocument()
  })

  it('has correct layout structure', () => {
    const { container } = render(<Home />)
    const main = container.querySelector('main')
    expect(main).toBeTruthy()
    expect(main).toHaveClass('flex', 'min-h-screen', 'flex-col')
  })

  it('heading has correct styling classes', () => {
    render(<Home />)
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveClass('text-4xl', 'font-bold', 'text-center')
  })

  it('renders without crashing', () => {
    expect(() => render(<Home />)).not.toThrow()
  })

  it('contains exactly one h1 heading', () => {
    render(<Home />)
    const headings = screen.getAllByRole('heading', { level: 1 })
    expect(headings).toHaveLength(1)
  })

  it('description paragraph has correct styling', () => {
    render(<Home />)
    const description = screen.getByText('A fullstack web application')
    expect(description).toHaveClass('text-center', 'text-xl')
  })
})
