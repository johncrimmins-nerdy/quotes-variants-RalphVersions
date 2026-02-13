import { render } from '@testing-library/react';
import Page from './page';

jest.mock('@nrdy-marketing-engine/internal-links/src/fetch-link-blocks', () => () => ({}));
jest.mock('../nsp/page', () => 'vt-base-page');
jest.mock('next/headers', () => ({ headers: jest.fn(() => new Headers()) }));

describe('Page', () => {
  it('renders', async () => {
    const { container } = render(await Page());
    expect(container).toMatchSnapshot();
  });
});
