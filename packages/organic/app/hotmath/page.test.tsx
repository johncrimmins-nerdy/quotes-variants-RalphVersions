import { render } from '@testing-library/react';
import HotmathIndexPage, { metadata } from './page';

jest.mock('./components/async-index-page', () => 'vt-help-pages-index');
jest.mock('../components/async-link-containers', () => 'vt-async-link-containers');
jest.mock('next/headers', () => ({
  headers: jest.fn(() => new Headers()),
}));

describe('HotmathIndexPage', () => {
  it('renders the Hotmath Index Page', async () => {
    render(<HotmathIndexPage />);
    expect(document.querySelector('vt-help-pages-index')).toBeInTheDocument();
  });
});

describe('metadata', () => {
  it('has metadata', () => {
    expect(metadata.title).toBeTruthy();
    expect(metadata.description).toBeTruthy();
  });
});
