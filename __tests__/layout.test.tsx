import { render, screen } from '@testing-library/react'
import RootLayout, { metadata } from '../app/layout'

// Mock next/font/google
jest.mock('next/font/google', () => ({
  Inter: () => ({ className: 'inter-font' }),
}))

// Mock globals.css
jest.mock('../app/globals.css', () => ({}), { virtual: true })

describe('RootLayout', () => {
  it('renders children content', () => {
    render(
      <RootLayout>
        <div data-testid="child">Child content</div>
      </RootLayout>
    )
    expect(screen.getByTestId('child')).toBeInTheDocument()
    expect(screen.getByText('Child content')).toBeInTheDocument()
  })

  it('renders multiple children', () => {
    render(
      <RootLayout>
        <div>Child 1</div>
        <div>Child 2</div>
      </RootLayout>
    )
    expect(screen.getByText('Child 1')).toBeInTheDocument()
    expect(screen.getByText('Child 2')).toBeInTheDocument()
  })

  it('renders without crashing', () => {
    expect(() =>
      render(
        <RootLayout>
          <span>test</span>
        </RootLayout>
      )
    ).not.toThrow()
  })

  it('renders a body in the document', () => {
    render(
      <RootLayout>
        <p>content</p>
      </RootLayout>
    )
    expect(document.body).toBeInTheDocument()
  })
})

describe('Metadata', () => {
  it('has correct title', () => {
    expect(metadata.title).toBe('Application')
  })

  it('has correct description', () => {
    expect(metadata.description).toBe('A web application')
  })

  it('metadata is defined', () => {
    expect(metadata).toBeDefined()
    expect(typeof metadata).toBe('object')
  })

  it('metadata title is a string', () => {
    expect(typeof metadata.title).toBe('string')
  })

  it('metadata description is a string', () => {
    expect(typeof metadata.description).toBe('string')
  })
})
