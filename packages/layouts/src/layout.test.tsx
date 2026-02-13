import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import Layout from './layout';
import SeoLayout from './seo-layout';
import SimpleLayout from './simple-layout';

jest.mock('@nrdy-marketing-engine/nerdy-head/src/nerdy-head', () => 'vt-nerdy-head');
jest.mock('@nrdy-marketing-engine/navbar/src/navbar', () => 'vt-navbar');
jest.mock('@nrdy-marketing-engine/footer/src/simple-footer', () => () => 'vt-simple-footer');
jest.mock('@nrdy-marketing-engine/footer/src/seo-footer', () => () => 'vt-seo-footer');

// Mocks window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

const mockMetadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Varsity Tutors, yada yada',
  openGraph: {
    image: 'https://assets2.varsitytutors.com/vt-ecom/images/vt/small_group_class-1x.b43d6386.jpg',
  },
  nspSlug: 'privacy-policy',
  indexable: false,
};

describe('Layout Component', () => {
  it('should render the given components', async () => {
    const { container } = render(
      <Layout metadata={mockMetadata} path="/">
        <div>Children</div>
      </Layout>
    );
    expect(container).toMatchSnapshot();
    expect(container.querySelectorAll('vt-nerdy-head').length).toEqual(1);
  });

  it('should render with new relic appID and license key', async () => {
    const { container } = render(
      <Layout
        metadata={mockMetadata}
        newRelicApplicationID="appID"
        newRelicLicenseKey="licenseKey"
        path="/"
      >
        <div>Children</div>
      </Layout>
    );
    expect(container).toMatchSnapshot();
  });
});

describe('Footer in the Layout component', () => {
  it('renders a simple footer', async () => {
    const { getByText } = render(
      <SimpleLayout
        metadata={mockMetadata}
        newRelicApplicationID="appID"
        newRelicLicenseKey="licenseKey"
        path="/"
      >
        <div>Children</div>
      </SimpleLayout>
    );

    expect(getByText('vt-simple-footer')).toBeInTheDocument();
  });

  it('renders a seo footer by default', async () => {
    const { getByText } = render(
      <SeoLayout
        metadata={mockMetadata}
        newRelicApplicationID="appID"
        newRelicLicenseKey="licenseKey"
        path="/"
      >
        <div>Children</div>
      </SeoLayout>
    );

    expect(getByText('vt-seo-footer')).toBeInTheDocument();
  });
});

describe('Navbar in the Layout component', () => {});
