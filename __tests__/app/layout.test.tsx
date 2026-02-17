import { render } from '@testing-library/react'
import RootLayout, { metadata } from '@/app/layout'

describe('RootLayout', () => {
  it('renders children correctly', () => {
    const { getByText } = render(
      <RootLayout>
        <div>Test Child</div>
      </RootLayout>
    )
    expect(getByText('Test Child')).toBeInTheDocument()
  })

  it('sets correct html lang attribute', () => {
    const { container } = render(
      <RootLayout>
        <div>Test</div>
      </RootLayout>
    )
    const html = container.querySelector('html')
    expect(html).toHaveAttribute('lang', 'en')
  })

  it('applies Inter font className to body', () => {
    const { container } = render(
      <RootLayout>
        <div>Test</div>
      </RootLayout>
    )
    const body = container.querySelector('body')
    const className = body?.className || ''
    expect(className).toBeTruthy()
    expect(className.length).toBeGreaterThan(0)
  })

  it('has correct document structure', () => {
    const { container } = render(
      <RootLayout>
        <div>Test</div>
      </RootLayout>
    )
    const html = container.querySelector('html')
    const body = container.querySelector('body')
    expect(html).toBeInTheDocument()
    expect(body).toBeInTheDocument()
  })

  it('renders multiple children', () => {
    const { getByText } = render(
      <RootLayout>
        <>
          <div>Child 1</div>
          <div>Child 2</div>
        </>
      </RootLayout>
    )
    expect(getByText('Child 1')).toBeInTheDocument()
    expect(getByText('Child 2')).toBeInTheDocument()
  })
})

describe('Metadata', () => {
  it('has correct title', () => {
    expect(metadata.title).toBe('Application')
  })

  it('has correct description', () => {
    expect(metadata.description).toBe('A web application')
  })

  it('contains all required metadata fields', () => {
    expect(metadata).toHaveProperty('title')
    expect(metadata).toHaveProperty('description')
  })
})
