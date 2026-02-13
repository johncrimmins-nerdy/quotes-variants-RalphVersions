import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import SearchResults from './search-results';

describe('SearchResults', () => {
  it('renders with error message when results is ERROR', async () => {
    const { container } = render(<SearchResults results="ERROR" />);
    expect(container.firstChild).toMatchSnapshot();
    expect(screen.getByText('Error fetching results')).toBeInTheDocument();
  });

  it('renders with searching message when results is FETCHING', async () => {
    const { container } = render(<SearchResults results="FETCHING" />);
    expect(container.firstChild).toMatchSnapshot();
    expect(screen.getByText('Searching...')).toBeInTheDocument();
  });

  it('renders nothing when results is EMPTY', async () => {
    const { container } = render(<SearchResults results="EMPTY" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('renders with result text when results is not EMPTY and type is header', async () => {
    const { container } = render(<SearchResults results={[{ type: 'header', text: 'text' }]} />);
    expect(container.firstChild).toMatchSnapshot();
    expect(screen.getByText('text')).toBeInTheDocument();
  });

  it('renders with result text when is not EMPTY and type is not header and href present', async () => {
    const { container } = render(
      <SearchResults results={[{ type: 'not header', text: 'text', href: '/results' }]} />
    );
    expect(container.firstChild).toMatchSnapshot();
    expect(screen.getByText('text')).toBeInTheDocument();
  });

  it('renders with result text when when results is not EMPTY and type is not header and href not present', async () => {
    const { container } = render(
      <SearchResults results={[{ type: 'not header', text: 'text', href: '/results' }]} />
    );
    expect(container.firstChild).toMatchSnapshot();
    expect(screen.getByText('text')).toBeInTheDocument();
  });
});
