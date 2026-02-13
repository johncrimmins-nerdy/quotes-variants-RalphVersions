import { render, screen } from '@testing-library/react';
import { headers } from 'next/headers';
import rootLayout from './layout';

jest.mock('./get-browser-timing-header', () => () => {});

jest.mock('@next/font/google', () => ({
  Poppins: jest.fn().mockReturnValue({ variable: 'poppins' }),
}));

jest.mock('next/headers', () => ({ headers: jest.fn(() => new Headers()) }));

const mockHeaders = headers as jest.MockedFunction<typeof headers>;
describe('<rootLayout />', () => {
  it('renders children', async () => {
    const { container } = render(
      await rootLayout({ bodyTag: 'div', children: 'children', htmlTag: 'div' })
    );
    expect(screen.getByText('children')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
    expect(container.innerHTML).not.toContain(
      'hover:[&amp;_button]:transform-none hover:[&amp;_button]:shadow-none'
    );
  });

  it('renders div without mobile hover override classes when desktop user agent specified', async () => {
    mockHeaders.mockReturnValue(
      new Headers({
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.3',
      })
    );
    const { container } = render(
      await rootLayout({ bodyTag: 'div', children: 'children', htmlTag: 'div' })
    );
    expect(container.innerHTML).not.toContain(
      'hover:[&amp;_button]:transform-none hover:[&amp;_button]:shadow-none'
    );
  });

  it('renders div with mobile hover override classes when mobile user agent specified', async () => {
    mockHeaders.mockReturnValue(
      new Headers({
        'User-Agent':
          'Mozilla/5.0 (iPhone; CPU iPhone OS 17_3_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1',
      })
    );
    const { container } = render(
      await rootLayout({ bodyTag: 'div', children: 'children', htmlTag: 'div' })
    );
    expect(container.innerHTML).toContain(
      'hover:[&amp;_button]:transform-none hover:[&amp;_button]:shadow-none'
    );
  });
});
