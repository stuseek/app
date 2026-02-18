import { render } from '@testing-library/react'
import Home from '../app/page'

describe('Snapshot tests', () => {
  it('Home page matches snapshot', () => {
    const { container } = render(<Home />)
    expect(container.firstChild).toMatchSnapshot()
  })

  it('Home page renders consistently', () => {
    const { container: first } = render(<Home />)
    const { container: second } = render(<Home />)
    expect(first.innerHTML).toEqual(second.innerHTML)
  })
})
