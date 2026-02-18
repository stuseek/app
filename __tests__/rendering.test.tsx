/**
 * Rendering Tests - Consistency, isolation, and re-render behavior
 */
import { render, screen, cleanup } from '@testing-library/react'
import Home from '../app/page'

afterEach(cleanup)

describe('Rendering - Determinism', () => {
  it('renders the same output on multiple renders', () => {
    const { container: a } = render(<Home />)
    const htmlA = a.innerHTML
    cleanup()
    const { container: b } = render(<Home />)
    expect(htmlA).toEqual(b.innerHTML)
  })

  it('renders no dynamic timestamps or random content', () => {
    const { container: a } = render(<Home />)
    const textA = a.textContent
    cleanup()
    const { container: b } = render(<Home />)
    expect(textA).toBe(b.textContent)
  })
})

describe('Rendering - DOM Validity', () => {
  it('root element is a main landmark', () => {
    const { container } = render(<Home />)
    const firstChild = container.firstChild as HTMLElement
    expect(firstChild.tagName.toLowerCase()).toBe('main')
  })

  it('contains no script tags (no inline scripts)', () => {
    const { container } = render(<Home />)
    const scripts = container.querySelectorAll('script')
    expect(scripts.length).toBe(0)
  })

  it('contains no iframe elements', () => {
    const { container } = render(<Home />)
    const iframes = container.querySelectorAll('iframe')
    expect(iframes.length).toBe(0)
  })

  it('all class names are strings', () => {
    const { container } = render(<Home />)
    const elements = container.querySelectorAll('[class]')
    elements.forEach(el => {
      expect(typeof el.className).toBe('string')
    })
  })
})

describe('Rendering - Isolation', () => {
  it('does not leak state between renders', () => {
    render(<Home />)
    const firstHeading = screen.getByRole('heading', { level: 1 }).textContent
    cleanup()
    render(<Home />)
    const secondHeading = screen.getByRole('heading', { level: 1 }).textContent
    expect(firstHeading).toBe(secondHeading)
  })

  it('component returns a valid React element', () => {
    const element = Home({})
    expect(element).not.toBeNull()
    expect(element).toBeDefined()
  })
})

describe('Rendering - Children Structure', () => {
  it('main contains exactly one direct child div', () => {
    const { container } = render(<Home />)
    const main = container.querySelector('main')
    const directDivChildren = Array.from(main?.children ?? []).filter(
      el => el.tagName === 'DIV'
    )
    expect(directDivChildren.length).toBe(1)
  })

  it('inner wrapper div contains heading and paragraph', () => {
    const { container } = render(<Home />)
    const wrapper = container.querySelector('.z-10')
    const h1 = wrapper?.querySelector('h1')
    const p = wrapper?.querySelector('p')
    expect(h1).toBeTruthy()
    expect(p).toBeTruthy()
  })
})
