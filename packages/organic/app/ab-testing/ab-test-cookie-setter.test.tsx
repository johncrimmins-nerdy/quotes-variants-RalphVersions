import { render } from '@testing-library/react';
import AbTestCookieSetter from './ab-test-cookie-setter';
// eslint-disable-next-line react/display-name
jest.mock('../components/cookie-setter', () => (props) => (
  <div data-testid="cookie-setter" {...props}></div>
));

describe('AbTestCookieSetter', () => {
  const abTestCookies = [
    {
      cookieName: 'abtest-quote_collateral_ab_test',
      cookieValue: 'variant',
      domain: '.asd.com',
      expires: 'Thu, 01 Jan 1970 00:00:00 GMT',
      path: '/',
      secure: true,
    },
  ];

  it('does not render CookieSetter if abTestCookies is empty', () => {
    const { queryByTestId } = render(
      <AbTestCookieSetter nspData={{ abTestMetaData: { abTestCookies: [], contentVersion: '' } }} />
    );
    expect(queryByTestId('cookie-setter')).toBeNull();
  });

  it('renders CookieSetter correctly when abTestCookies are provided', () => {
    const { getAllByTestId } = render(
      <AbTestCookieSetter nspData={{ abTestMetaData: { abTestCookies, contentVersion: '' } }} />
    );
    const cookieSetters = getAllByTestId('cookie-setter');
    expect(cookieSetters.length).toBe(abTestCookies.length);
  });

  it('passes correct props to CookieSetter components', () => {
    const { getAllByTestId } = render(
      <AbTestCookieSetter nspData={{ abTestMetaData: { abTestCookies, contentVersion: '' } }} />
    );
    const cookieSetters = getAllByTestId('cookie-setter');

    cookieSetters.forEach((cookieSetter, index) => {
      expect(cookieSetter).toHaveAttribute('cookiename', abTestCookies[index].cookieName);
      expect(cookieSetter).toHaveAttribute('cookievalue', abTestCookies[index].cookieValue);
      expect(cookieSetter).toHaveAttribute('domain', abTestCookies[index].domain);
      expect(cookieSetter).toHaveAttribute('path', abTestCookies[index].path);
      expect(cookieSetter).toHaveAttribute('expires', abTestCookies[index].expires);
    });
  });
});
