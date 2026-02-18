import { render, screen } from '@testing-library/react';
import Home from '../page';
import RootLayout from '../layout';

describe('Full Page Integration', () => {
  it('renders Home inside RootLayout without errors', () => {
    expect(() =>
      render(
        <RootLayout>
          <Home />
        </RootLayout>
      )
    ).not.toThrow();
  });

  it('heading is accessible inside layout', () => {
    render(
      <RootLayout>
        <Home />
      </RootLayout>
    );
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('description text is visible inside layout', () => {
    render(
      <RootLayout>
        <Home />
      </RootLayout>
    );
    expect(screen.getByText('A fullstack web application')).toBeInTheDocument();
  });

  it('main content area renders with children from Home', () => {
    render(
      <RootLayout>
        <Home />
      </RootLayout>
    );
    const main = screen.getByRole('main');
    expect(main).toContainElement(screen.getByRole('heading', { level: 1 }));
  });

  it('page renders within body element when using layout', () => {
    const { container } = render(
      <RootLayout>
        <Home />
      </RootLayout>
    );
    const body = container.querySelector('body');
    expect(body).toBeTruthy();
    expect(body?.textContent).toContain('Welcome to Application');
  });
});

describe('Home Page - DOM Structure', () => {
  it('has correct nesting: main > div > h1', () => {
    const { container } = render(<Home />);
    const main = container.querySelector('main');
    expect(main).toBeTruthy();
    const div = main?.querySelector('div');
    expect(div).toBeTruthy();
    const h1 = div?.querySelector('h1');
    expect(h1).toBeTruthy();
  });

  it('inner div has max-width class', () => {
    const { container } = render(<Home />);
    const div = container.querySelector('main > div');
    expect(div?.className).toContain('max-w-5xl');
  });

  it('page does not render any form elements', () => {
    const { container } = render(<Home />);
    expect(container.querySelector('form')).toBeNull();
  });

  it('page does not render any anchor links', () => {
    const { container } = render(<Home />);
    expect(container.querySelector('a')).toBeNull();
  });

  it('page does not render any images', () => {
    const { container } = render(<Home />);
    expect(container.querySelector('img')).toBeNull();
  });

  it('page does not render any buttons', () => {
    const { container } = render(<Home />);
    expect(container.querySelector('button')).toBeNull();
  });
});
