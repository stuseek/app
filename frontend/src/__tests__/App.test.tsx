import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import App from '../App'

describe('App Component', () => {
  it('renders without crashing', () => {
    expect(() => render(<App />)).not.toThrow()
  })

  it('renders Home page on / route', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  })

  it('renders AI-Powered Application heading', () => {
    render(<App />)
    expect(screen.getByText('AI-Powered Application')).toBeInTheDocument()
  })

  it('renders the welcome message', () => {
    render(<App />)
    expect(screen.getByText(/Welcome to your NullProtocol AI generated app/)).toBeInTheDocument()
  })

  it('App is a function', () => {
    expect(typeof App).toBe('function')
  })
})
