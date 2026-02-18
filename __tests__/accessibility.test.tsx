import { render, screen } from '@testing-library/react'
import Home from '../app/page'

describe('Accessibility', () => {
  it('main landmark is present', () => {
    render(<Home />)
    expect(screen.getByRole('main')).toBeInTheDocument()
  })

  it('heading hierarchy starts at h1', () => {
    render(<Home />)
    const h1 = screen.queryByRole('heading', { level: 1 })
    expect(h1).toBeInTheDocument()
  })

  it('page has readable text content', () => {
    render(<Home />)
    const text = screen.getByText(/Welcome to Application/i)
    expect(text).toBeVisible()
  })

  it('no empty heading elements', () => {
    render(<Home />)
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent?.trim()).not.toBe('')
  })

  it('paragraph text is visible', () => {
    render(<Home />)
    const paragraph = screen.getByText(/A fullstack web application/i)
    expect(paragraph).toBeVisible()
  })

  it('does not render broken UI (no undefined/null text nodes)', () => {
    const { container } = render(<Home />)
    expect(container.innerHTML).not.toContain('undefined')
    expect(container.innerHTML).not.toContain('[object Object]')
  })
})
