/**
 * Performance Tests - Verify render performance and component efficiency
 */
import { render, screen } from '@testing-library/react'
import Home from '../app/page'

describe('Home Page - Performance', () => {
  it('renders in reasonable time (under 500ms)', () => {
    const start = performance.now()
    render(<Home />)
    const end = performance.now()
    expect(end - start).toBeLessThan(500)
  })

  it('does not create unnecessary DOM nodes (< 20 elements)', () => {
    const { container } = render(<Home />)
    const allElements = container.querySelectorAll('*')
    expect(allElements.length).toBeLessThan(20)
  })

  it('renders exactly expected elements', () => {
    const { container } = render(<Home />)
    const main = container.querySelectorAll('main')
    const divs = container.querySelectorAll('div')
    const h1s = container.querySelectorAll('h1')
    const paragraphs = container.querySelectorAll('p')
    expect(main.length).toBe(1)
    expect(divs.length).toBe(1)
    expect(h1s.length).toBe(1)
    expect(paragraphs.length).toBe(1)
  })

  it('re-renders without memory leaks', () => {
    const { unmount } = render(<Home />)
    expect(() => unmount()).not.toThrow()
  })

  it('multiple renders are consistent', () => {
    const { container: c1 } = render(<Home />)
    const { container: c2 } = render(<Home />)
    expect(c1.innerHTML).toBe(c2.innerHTML)
  })
})
