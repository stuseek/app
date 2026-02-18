/**
 * SEO Tests - Verify metadata and SEO-critical elements
 */
import { render } from '@testing-library/react'
import Home from '../app/page'
import { metadata } from '../app/layout'

describe('SEO - Metadata', () => {
  it('has a non-empty title', () => {
    expect(metadata.title).toBeTruthy()
    expect((metadata.title as string).length).toBeGreaterThan(0)
  })

  it('has a non-empty description', () => {
    expect(metadata.description).toBeTruthy()
    expect((metadata.description as string).length).toBeGreaterThan(0)
  })

  it('title is reasonably short for SEO (< 70 chars)', () => {
    expect((metadata.title as string).length).toBeLessThan(70)
  })

  it('description is within SEO recommended length (< 160 chars)', () => {
    expect((metadata.description as string).length).toBeLessThan(160)
  })

  it('metadata object has expected keys', () => {
    expect(metadata).toHaveProperty('title')
    expect(metadata).toHaveProperty('description')
  })
})

describe('SEO - Page Structure', () => {
  it('page has a single h1 (important for SEO)', () => {
    const { container } = render(<Home />)
    const h1s = container.querySelectorAll('h1')
    expect(h1s.length).toBe(1)
  })

  it('h1 contains meaningful text', () => {
    const { container } = render(<Home />)
    const h1 = container.querySelector('h1')
    expect(h1?.textContent?.trim().length).toBeGreaterThan(3)
  })

  it('page does not contain raw object notation in text', () => {
    const { container } = render(<Home />)
    expect(container.textContent).not.toMatch(/\[object/)
  })

  it('page does not contain undefined text', () => {
    const { container } = render(<Home />)
    expect(container.textContent).not.toContain('undefined')
  })
})
