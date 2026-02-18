/**
 * Error Boundary & Resilience Tests
 */
import { render, screen } from '@testing-library/react'
import Home from '../app/page'

// Suppress console.error for expected error tests
const originalError = console.error
beforeEach(() => {
  console.error = jest.fn()
})
afterEach(() => {
  console.error = originalError
})

describe('Component Resilience', () => {
  it('renders Home without any props without crashing', () => {
    expect(() => render(<Home />)).not.toThrow()
  })

  it('Home component is a pure/static component (no required props)', () => {
    // If it renders without props, it has no required props
    const { container } = render(<Home />)
    expect(container).not.toBeNull()
    expect(container.childElementCount).toBeGreaterThan(0)
  })

  it('container has child elements after render', () => {
    const { container } = render(<Home />)
    expect(container.firstChild).not.toBeNull()
  })

  it('renders deterministically across multiple calls', () => {
    const { container: first } = render(<Home />)
    const { container: second } = render(<Home />)
    expect(first.innerHTML).toStrictEqual(second.innerHTML)
  })

  it('does not render null or undefined as text', () => {
    const { container } = render(<Home />)
    const text = container.textContent || ''
    expect(text).not.toMatch(/\bnull\b/)
    expect(text).not.toMatch(/\bundefined\b/)
  })

  it('page structure is predictable - main contains all content', () => {
    const { container } = render(<Home />)
    const main = container.querySelector('main')
    expect(main).not.toBeNull()
    // All visible text should be inside main
    expect(main?.textContent).toContain('Welcome to Application')
    expect(main?.textContent).toContain('A fullstack web application')
  })
})
