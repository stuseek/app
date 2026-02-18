import { render, screen } from '@testing-library/react';
import RootLayout, { metadata } from '../layout';

describe('RootLayout', () => {
  it('renders children correctly', () => {
    render(
      <RootLayout>
        <div data-testid="child">Hello World</div>
      </RootLayout>
    );
    expect(screen.getByTestId('child')).toBeInTheDocument();
  });

  it('renders children with correct text', () => {
    render(
      <RootLayout>
        <span>Test Content</span>
      </RootLayout>
    );
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('renders html element', () => {
    const { container } = render(
      <RootLayout>
        <div>child</div>
      </RootLayout>
    );
    expect(container.querySelector('html')).toBeTruthy();
  });

  it('renders body element', () => {
    const { container } = render(
      <RootLayout>
        <div>child</div>
      </RootLayout>
    );
    expect(container.querySelector('body')).toBeTruthy();
  });

  it('html element has lang attribute set to en', () => {
    const { container } = render(
      <RootLayout>
        <div>child</div>
      </RootLayout>
    );
    const html = container.querySelector('html');
    expect(html?.getAttribute('lang')).toBe('en');
  });

  it('renders multiple children correctly', () => {
    render(
      <RootLayout>
        <div data-testid="child1">First</div>
        <div data-testid="child2">Second</div>
      </RootLayout>
    );
    expect(screen.getByTestId('child1')).toBeInTheDocument();
    expect(screen.getByTestId('child2')).toBeInTheDocument();
  });

  it('renders null children without crashing', () => {
    expect(() =>
      render(<RootLayout>{null}</RootLayout>)
    ).not.toThrow();
  });
});

describe('Metadata', () => {
  it('has correct title', () => {
    expect(metadata.title).toBe('Application');
  });

  it('has correct description', () => {
    expect(metadata.description).toBe('A web application');
  });

  it('metadata is an object', () => {
    expect(typeof metadata).toBe('object');
  });

  it('metadata title is a string', () => {
    expect(typeof metadata.title).toBe('string');
  });

  it('metadata description is a string', () => {
    expect(typeof metadata.description).toBe('string');
  });
});
