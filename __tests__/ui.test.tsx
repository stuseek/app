/**
 * UI / Component Tests - Detailed rendering and styling checks
 */
import { render, screen } from '@testing-library/react'
import Home from '../app/page'

describe('Home Page - UI Structure', () => {
  it('wrapper div has z-index class', () => {
    const { container } = render(<Home />)
    const wrapper = container.querySelector('.z-10')
    expect(wrapper).toBeInTheDocument()
  })

  it('wrapper div has max-width class', () => {
    const { container } = render(<Home />)
    const wrapper = container.querySelector('.max-w-5xl')
    expect(wrapper).toBeInTheDocument()
  })

  it('wrapper div has full width class', () => {
    const { container } = render(<Home />)
    const wrapper = container.querySelector('.w-full')
    expect(wrapper).toBeInTheDocument()
  })

  it('main element has padding class', () => {
    const { container } = render(<Home />)
    const main = container.querySelector('main')
    expect(main?.className).toContain('p-24')
  })

  it('main has flex-col direction', () => {
    const { container } = render(<Home />)
    const main = container.querySelector('main')
    expect(main?.className).toContain('flex-col')
  })

  it('renders items centered vertically', () => {
    const { container } = render(<Home />)
    const main = container.querySelector('main')
    expect(main?.className).toContain('justify-center')
  })

  it('renders items centered horizontally', () => {
    const { container } = render(<Home />)
    const main = container.querySelector('main')
    expect(main?.className).toContain('items-center')
  })

  it('heading has margin-bottom class', () => {
    render(<Home />)
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.className).toContain('mb-8')
  })

  it('heading uses font-mono wrapper', () => {
    const { container } = render(<Home />)
    const fontMono = container.querySelector('.font-mono')
    expect(fontMono).toBeInTheDocument()
  })
})

describe('Home Page - Content Integrity', () => {
  it('heading text is exact match', () => {
    render(<Home />)
    expect(screen.getByText('Welcome to Application')).toBeInTheDocument()
  })

  it('description text is exact match', () => {
    render(<Home />)
    expect(screen.getByText('A fullstack web application')).toBeInTheDocument()
  })

  it('renders no extra unexpected headings', () => {
    render(<Home />)
    const allHeadings = screen.getAllByRole('heading')
    expect(allHeadings.length).toBe(1)
  })

  it('page has no broken image elements', () => {
    const { container } = render(<Home />)
    const brokenImgs = Array.from(container.querySelectorAll('img')).filter(
      img => !img.getAttribute('alt')
    )
    expect(brokenImgs.length).toBe(0)
  })
})
