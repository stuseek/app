import { render, screen } from '@testing-library/react';
import Home from '../page';
import RootLayout from '../layout';

describe('Home Page - Accessibility', () => {
  it('has no redundant aria roles', () => {
    render(<Home />);
    const mains = screen.getAllByRole('main');
    expect(mains).toHaveLength(1);
  });

  it('heading hierarchy is correct (h1 present)', () => {
    render(<Home />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('heading text is meaningful', () => {
    render(<Home />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading.textContent?.length).toBeGreaterThan(0);
  });

  it('no empty text nodes in main content', () => {
    render(<Home />);
    const main = screen.getByRole('main');
    expect(main.textContent?.trim().length).toBeGreaterThan(0);
  });

  it('main element is visible in the DOM', () => {
    render(<Home />);
    const main = screen.getByRole('main');
    expect(main).toBeVisible();
  });
});

describe('RootLayout - Accessibility', () => {
  it('html element has lang attribute for screen readers', () => {
    const { container } = render(
      <RootLayout>
        <div>content</div>
      </RootLayout>
    );
    const html = container.querySelector('html');
    expect(html).toHaveAttribute('lang', 'en');
  });

  it('body renders children accessibly', () => {
    render(
      <RootLayout>
        <main>
          <h1>Accessible Content</h1>
        </main>
      </RootLayout>
    );
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('renders landmark regions correctly', () => {
    render(
      <RootLayout>
        <main>
          <nav>Navigation</nav>
        </main>
      </RootLayout>
    );
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });
});
