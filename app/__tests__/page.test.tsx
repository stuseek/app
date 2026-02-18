import { render, screen } from '@testing-library/react';
import Home from '../page';

describe('Home Page', () => {
  it('renders without crashing', () => {
    const { container } = render(<Home />);
    expect(container).toBeTruthy();
  });

  it('renders a main element', () => {
    render(<Home />);
    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  it('renders the welcome heading', () => {
    render(<Home />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('heading has correct text content', () => {
    render(<Home />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading.textContent).toBe('Welcome to Application');
  });

  it('renders the description text', () => {
    render(<Home />);
    expect(screen.getByText('A fullstack web application')).toBeInTheDocument();
  });

  it('main element contains the heading', () => {
    render(<Home />);
    const main = screen.getByRole('main');
    const heading = screen.getByRole('heading', { level: 1 });
    expect(main).toContainElement(heading);
  });

  it('main element contains the description', () => {
    render(<Home />);
    const main = screen.getByRole('main');
    const description = screen.getByText('A fullstack web application');
    expect(main).toContainElement(description);
  });

  it('renders exactly one h1 heading', () => {
    render(<Home />);
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
  });

  it('main element has correct className for full screen layout', () => {
    render(<Home />);
    const main = screen.getByRole('main');
    expect(main.className).toContain('min-h-screen');
  });

  it('heading has bold styling class', () => {
    render(<Home />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading.className).toContain('font-bold');
  });

  it('description paragraph has text-center class', () => {
    render(<Home />);
    const description = screen.getByText('A fullstack web application');
    expect(description.className).toContain('text-center');
  });

  it('returns a valid JSX element', () => {
    const element = Home();
    expect(element).toBeTruthy();
    expect(typeof element).toBe('object');
  });
});
