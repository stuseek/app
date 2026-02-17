import { render } from '@testing-library/react'
import RootLayout from '@/app/layout'

describe('Layout Snapshots', () => {
  it('matches snapshot with children', () => {
    const { container } = render(
      <RootLayout>
        <div>Test Content</div>
      </RootLayout>
    )
    expect(container).toMatchSnapshot()
  })

  it('html element snapshot remains consistent', () => {
    const { container } = render(
      <RootLayout>
        <div>Test</div>
      </RootLayout>
    )
    const html = container.querySelector('html')
    expect(html).toMatchSnapshot()
  })

  it('body element snapshot remains consistent', () => {
    const { container } = render(
      <RootLayout>
        <div>Test</div>
      </RootLayout>
    )
    const body = container.querySelector('body')
    expect(body).toMatchSnapshot()
  })
})
