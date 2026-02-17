import { render } from '@testing-library/react'
import Home from '@/app/page'

describe('Home Page Snapshots', () => {
  it('matches snapshot', () => {
    const { container } = render(<Home />)
    expect(container).toMatchSnapshot()
  })

  it('heading snapshot remains consistent', () => {
    const { getByRole } = render(<Home />)
    const heading = getByRole('heading', { name: /welcome to application/i })
    expect(heading).toMatchSnapshot()
  })

  it('description text snapshot remains consistent', () => {
    const { getByText } = render(<Home />)
    const description = getByText(/a fullstack web application/i)
    expect(description).toMatchSnapshot()
  })

  it('main container snapshot remains consistent', () => {
    const { container } = render(<Home />)
    const main = container.querySelector('main')
    expect(main).toMatchSnapshot()
  })
})
