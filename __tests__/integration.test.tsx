/**
 * Integration Tests - Test interaction between layout and page components
 */
import { render, screen } from '@testing-library/react'
import Home from '../app/page'
import { metadata } from '../app/layout'

jest.mock('next/font/google', () => ({
  Inter: () => ({ className: 'inter-font' }),
}))
jest.mock('../app/globals.css', () => ({}), { virtual: true })

describe('Page + Metadata Integration', () => {
  it('page heading relates to app title in metadata', () => {
    render(<Home />)
    const heading = screen.getByRole('heading', { level: 1 })
    // Both should reference the application
    expect(heading.textContent).toContain('Application')
    expect(metadata.title).toContain('Application')
  })

  it('page description content aligns with metadata description', () => {
    render(<Home />)
    const bodyText = screen.getByText(/web application/i)
    expect(bodyText).toBeInTheDocument()
    expect(metadata.description).toMatch(/web application/i)
  })

  it('metadata title and page h1 are both non-empty strings', () => {
    render(<Home />)
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent?.trim()).not.toBe('')
    expect((metadata.title as string).trim()).not.toBe('')
  })
})

describe('Next.js App Router - Module Exports', () => {
  it('page module exports a default function component', () => {
    const pageModule = require('../app/page')
    expect(typeof pageModule.default).toBe('function')
  })

  it('layout module exports a default function component', () => {
    const layoutModule = require('../app/layout')
    expect(typeof layoutModule.default).toBe('function')
  })

  it('layout module exports metadata as named export', () => {
    const layoutModule = require('../app/layout')
    expect(layoutModule.metadata).toBeDefined()
    expect(typeof layoutModule.metadata).toBe('object')
  })

  it('page component returns JSX (object)', () => {
    const HomeComponent = require('../app/page').default
    const result = HomeComponent()
    expect(result).toBeDefined()
    expect(typeof result).toBe('object')
  })
})
