import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import Home from '../pages/Home'

describe('Home Page', () => {
  it('renders without crashing', () => {
    expect(() => render(<Home />)).not.toThrow()
  })

  it('renders main element', () => {
    render(<Home />)
    expect(screen.getByRole('main')).toBeInTheDocument()
  })

  it('renders h1 heading', () => {
    render(<Home />)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  })

  it('heading contains AI-Powered Application', () => {
    render(<Home />)
    expect(screen.getByText('AI-Powered Application')).toBeInTheDocument()
  })

  it('renders welcome paragraph', () => {
    render(<Home />)
    expect(screen.getByText(/Welcome to your NullProtocol AI generated app/)).toBeInTheDocument()
  })

  it('main has padding style', () => {
    render(<Home />)
    const main = screen.getByRole('main')
    expect(main.style.padding).toBe('2rem')
  })

  it('main has text-align center', () => {
    render(<Home />)
    const main = screen.getByRole('main')
    expect(main.style.textAlign).toBe('center')
  })

  it('heading is visible', () => {
    render(<Home />)
    expect(screen.getByRole('heading', { level: 1 })).toBeVisible()
  })

  it('contains exactly one h1', () => {
    render(<Home />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('Home is a function component', () => {
    expect(typeof Home).toBe('function')
  })
})
