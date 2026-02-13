import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import CTABanner from './cta-banner';

describe('CTABannerComponent', () => {
  const ctaBanner = (
    <CTABanner
      action="scroll"
      ctaText="Get started"
      href="/"
      phoneNumber="(800) 803-4058"
      target="#something"
      text="We're open! Call now"
      themeVersion={true}
    />
  );

  it('Renders UI with basic usage', async () => {
    render(ctaBanner);
    expect(screen.getByText("We're open! Call now")).toBeInTheDocument();
    expect(screen.getByText('Get started')).toBeInTheDocument();
    expect(screen.getByText('(800) 803-4058')).toBeInTheDocument();
    expect(screen.getByText('(800) 803-4058').closest('a')).toHaveAttribute(
      'href',
      'tel:+18008034058'
    );
    document.querySelector('svg');
    expect(document.querySelector('svg')).toBeInTheDocument();
  });

  it('Renders with no phone number', async () => {
    render(
      <CTABanner
        action="scroll"
        ctaText="Get started"
        href="/"
        phoneNumber=""
        target="#something"
        text="We're open! Call now"
        themeVersion={true}
      />
    );
    expect(screen.getByText("We're open! Call now")).toBeInTheDocument();
    expect(screen.getByText('Get started')).toBeInTheDocument();
    expect(screen.queryByText('(800) 803-4058')).not.toBeInTheDocument();
    expect(screen.queryByTestId('phone-call')).not.toBeInTheDocument();
  });

  it('Renders link', async () => {
    render(
      <CTABanner
        action="link"
        ctaText="Get started"
        href="https://www.varsitytutors.com"
        phoneNumber="(800) 803-4058"
        target="#something"
        text="We're open! Call now"
        themeVersion={true}
      />
    );
    expect(screen.getByText('Get started').closest('a')).toHaveAttribute(
      'href',
      'https://www.varsitytutors.com'
    );
  });
});
