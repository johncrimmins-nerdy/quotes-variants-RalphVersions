import { render } from '@testing-library/react';
import { RequestCookies } from 'next/dist/compiled/@edge-runtime/cookies';
import { cookies, headers } from 'next/headers';
import CallNowBanner from '.';

jest.mock('next/headers', () => ({
  cookies: jest.fn(() => new RequestCookies(new Headers())),
  headers: jest.fn(() => new Headers()),
}));

const mockHeaders = headers as jest.MockedFunction<typeof headers>;
const mockCookies = cookies as jest.Mock;

jest.mock('../../nme-page-fetch', () =>
  jest.fn(async () =>
    Promise.resolve({
      nmePage: {
        body: [],
        seoMetadata: {
          description: 'Tutoring',
          title: 'Calculus Tutors',
        },
      },
    })
  )
);

describe('<CallNowBanner />', () => {
  it('renders', async () => {
    const { container, getByText } = render(await CallNowBanner());
    expect(getByText('(888) 888-0446')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  it('renders with a Canadaian phone number when given canada locale', async () => {
    mockHeaders.mockReturnValue(new Headers({ 'x-nme-route-intl': '/ca' }));
    const { getByText } = render(await CallNowBanner());
    expect(getByText('(647) 952-2150')).toBeInTheDocument();
  });

  it('renders with a UK phone number when given UK locale', async () => {
    mockHeaders.mockReturnValue(new Headers({ 'x-nme-route-intl': '/gb' }));
    const { getByText } = render(await CallNowBanner());
    expect(getByText('020 3322 9665')).toBeInTheDocument();
  });

  it('resets the phone number when cookie is intl but page is not', async () => {
    mockCookies.mockReturnValue(
      new RequestCookies(new Headers({ cookie: 'sticky_phone_number_=6479522150' }))
    );

    mockHeaders.mockReturnValue(new Headers({ 'x-nme-route-intl': '' }));
    const { getByText, rerender } = render(await CallNowBanner());
    expect(getByText('(888) 888-0446')).toBeInTheDocument();
  });
});
