import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import ErrorBoundary from './error-boundary';

describe('ErrorBoundary Component', () => {
  it('renders', async () => {
    expect(() => render(<ErrorBoundary>Test</ErrorBoundary>)).not.toThrow();
  });

  beforeEach(() => {
    const spy = jest.spyOn(console, 'error');
    spy.mockImplementation(() => {});
  });

  const ThrowError = () => {
    throw new Error('JS error has occurred');
  };

  it('displays nothing when child component JS fails', async () => {
    const { container } = render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>
    );

    expect(container.innerHTML).toBeFalsy();
  });

  it('renders fallback UI when supplied and component JS fails', async () => {
    const fallbackComponent = <div data-testid="fallback" />;

    render(
      <ErrorBoundary fallbackComponent={fallbackComponent}>
        <ThrowError />
      </ErrorBoundary>
    );

    expect(screen.getByTestId('fallback')).toBeVisible();
  });
});
