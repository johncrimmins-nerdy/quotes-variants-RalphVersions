import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import { getByText, render, screen } from '@testing-library/react';
import { useSearchParams } from 'next/navigation';
import PriceCard from './price-card';

jest.mock('launchdarkly-react-client-sdk', () => ({
  useLDClient: jest.fn(() => null),
}));
jest.mock('next/navigation', () => ({
  useSearchParams: jest.fn(() => new URLSearchParams()),
  usePathname: jest.fn(() => '/memberships'),
}));

describe('PriceCard', () => {
  it('renders a price card', async () => {
    const { container } = render(
      <PriceCard
        buttons={[{ text: 'Get Started' }]}
        content={buildSimpleStructuredText('Content')}
        heading={buildSimpleStructuredText('Heading')}
        price="$100"
      />
    );

    expect(container).toMatchSnapshot();
    expect(getByText(container, 'Content')).toBeTruthy();
    expect(getByText(container, 'Heading')).toBeTruthy();
    expect(getByText(container, 'Get Started')).toBeTruthy();
  });

  it('replaces /membership/checkout with /checkout in button href when ECOMM-643 variation is true', async () => {
    const { useLDClient } = require('launchdarkly-react-client-sdk');
    const { usePathname } = require('next/navigation');
    useLDClient.mockReturnValue({ variation: () => true });
    usePathname.mockReturnValue('/memberships');
    const { container } = render(
      <PriceCard
        buttons={[{ href: '/membership/checkout', text: 'Checkout' }]}
        content={buildSimpleStructuredText('Content')}
        heading={buildSimpleStructuredText('Heading')}
        price="$100"
      />
    );
    expect(screen.getByRole('link', { name: /Checkout/ })).toHaveAttribute('href', '/checkout');
    expect(container).toMatchSnapshot();
  });

  it('does not replace href if not in ECOMM-643 test path', async () => {
    const { useLDClient } = require('launchdarkly-react-client-sdk');
    const { usePathname } = require('next/navigation');
    useLDClient.mockReturnValue({ variation: () => true });
    usePathname.mockReturnValue('/not-a-test-path');
    const { container } = render(
      <PriceCard
        buttons={[{ href: '/membership/checkout', text: 'Checkout' }]}
        content={buildSimpleStructuredText('Content')}
        heading={buildSimpleStructuredText('Heading')}
        price="$100"
      />
    );
    expect(screen.getByRole('link', { name: /Checkout/ })).toHaveAttribute(
      'href',
      '/membership/checkout'
    );
    expect(container).toMatchSnapshot();
  });

  it('does not replace href if ECOMM-643 variation is false', async () => {
    const { useLDClient } = require('launchdarkly-react-client-sdk');
    const { usePathname } = require('next/navigation');
    useLDClient.mockReturnValue({ variation: () => false });
    usePathname.mockReturnValue('/memberships');
    const { container } = render(
      <PriceCard
        buttons={[{ href: '/membership/checkout', text: 'Checkout' }]}
        content={buildSimpleStructuredText('Content')}
        heading={buildSimpleStructuredText('Heading')}
        price="$100"
      />
    );
    expect(screen.getByRole('link', { name: /Checkout/ })).toHaveAttribute(
      'href',
      '/membership/checkout'
    );
    expect(container).toMatchSnapshot();
  });

  it('appends search params to button hrefs', async () => {
    (useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams('foo=bar'));
    const { container } = render(
      <PriceCard
        buttons={[{ href: '/foo', text: 'Get Started' }]}
        content={buildSimpleStructuredText('Content')}
        heading={buildSimpleStructuredText('Heading')}
        price="$100"
      />
    );

    expect(container).toMatchSnapshot();
    expect(screen.getByRole('link', { name: /Get Started/ })).toHaveAttribute(
      'href',
      '/foo?foo=bar'
    );
  });
});
