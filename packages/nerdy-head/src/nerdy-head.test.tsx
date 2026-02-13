import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import NerdyHead from './nerdy-head';

const mockMetadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Varsity Tutors, yada yada',
  openGraph: {
    image: 'https://assets2.varsitytutors.com/vt-ecom/images/vt/small_group_class-1x.b43d6386.jpg',
  },
  nspSlug: 'privacy-policy',
  indexable: false,
  canonical: '/privacy-policy',
};

jest.mock('next/head', () => 'vt-head');

describe('NerdyHead Component', () => {
  it('should render with metadata', async () => {
    const { container } = render(<NerdyHead metadata={mockMetadata} />);
    expect(container).toMatchSnapshot();
  });

  it('should render with meta data title', async () => {
    const { container } = render(<NerdyHead metadata={mockMetadata} />);
    expect(container.querySelector('title').textContent).toEqual('Privacy Policy');
    expect(container.querySelector('meta[name=description]')).toHaveAttribute(
      'content',
      'Privacy Policy for Varsity Tutors, yada yada'
    );
    expect(container.querySelector("meta[property='og:title']")).toHaveAttribute(
      'content',
      'Privacy Policy'
    );
  });

  it('should render with meta data title with Varsity Tutors prefix', async () => {
    const { container } = render(
      <NerdyHead
        metadata={{ ...mockMetadata, title: 'MetaData Title - Varsity Tutors yada yada' }}
      />
    );
    expect(container.querySelector('title').textContent).toEqual(
      'MetaData Title - Varsity Tutors yada yada'
    );
    expect(container.querySelector("meta[property='og:title']")).toHaveAttribute(
      'content',
      'MetaData Title'
    );
  });

  it('should render with og meta data', async () => {
    const { container } = render(<NerdyHead metadata={mockMetadata} />);
    expect(container.querySelector("meta[property='og:description']")).toHaveAttribute(
      'content',
      'Privacy Policy for Varsity Tutors, yada yada'
    );
    expect(container.querySelector("meta[property='og:image']")).toHaveAttribute(
      'content',
      'https://assets2.varsitytutors.com/vt-ecom/images/vt/small_group_class-1x.b43d6386.jpg'
    );
    expect(container.querySelector('meta[name=nsp-slug]')).toHaveAttribute(
      'content',
      'privacy-policy'
    );
    expect(container.querySelector("meta[property='og:url']")).toHaveAttribute(
      'content',
      'https://www.example.com/privacy-policy'
    );
  });

  it("should render with robots when 'indexable' is missing or false", async () => {
    const { container } = render(<NerdyHead metadata={mockMetadata} />);
    expect(container.querySelector('meta[name=robots]')).toHaveAttribute(
      'content',
      'noindex, nofollow'
    );
    expect(container.querySelector('meta[name=production-robots]')).toHaveAttribute(
      'content',
      'noindex, nofollow'
    );
  });

  it('should render with robots meta data when indexable is true', async () => {
    const { container } = render(<NerdyHead metadata={{ ...mockMetadata, indexable: true }} />);
    expect(container.querySelector('meta[name=robots]')).toHaveAttribute(
      'content',
      'noindex, nofollow'
    );
    expect(container.querySelector('meta[name=production-robots]')).toHaveAttribute('content', '');
  });

  it('should render alternate links', async () => {
    const { container } = render(
      <NerdyHead
        metadata={{
          ...mockMetadata,
          alternates: [
            { href: 'https://www.varsitytutors.com', hrefLang: 'en' },
            { href: 'https://www.varsitytutors.com/fr', hrefLang: 'fr' },
          ],
        }}
      />
    );
    expect(container.querySelector("link[rel='alternate'][href='https://www.varsitytutors.com']"))
      .toBeInTheDocument;
    expect(
      container.querySelector("link[rel='alternate'][href='https://www.varsitytutors.com/fr']")
    ).toBeInTheDocument;
  });

  it('Should render ab test data when abTestVariant is present', async () => {
    const metadata = {
      ...mockMetadata,
      contentVersion: 'ab_test/variant',
    };
    const { container } = render(<NerdyHead metadata={{ ...metadata, indexable: true }} />);
    expect(container.querySelector('meta[name="content-version"]')).toHaveAttribute(
      'content',
      'ab_test/variant'
    );
  });

  describe('for prod', () => {
    beforeEach(() => {
      process.env.NEXT_PUBLIC_INDEXABLE = '1';
    });

    afterEach(() => {
      process.env.NEXT_PUBLIC_INDEXABLE = '';
    });

    it('should skip robots meta data when indexable is true', async () => {
      const { container } = render(<NerdyHead metadata={{ ...mockMetadata, indexable: true }} />);
      expect(container).toMatchSnapshot();
      expect(container.querySelector('meta[name=robots]')).not.toBeInTheDocument();
      expect(container.querySelector('meta[name=production-robots]')).not.toBeInTheDocument();
    });

    it('should render robots meta data when indexable is false', async () => {
      const { container } = render(<NerdyHead metadata={mockMetadata} />);
      expect(container).toMatchSnapshot();
      expect(container.querySelector('meta[name=robots]')).toHaveAttribute(
        'content',
        'noindex, nofollow'
      );
      expect(container.querySelector('meta[name=production-robots]')).not.toBeInTheDocument();
    });
  });

  describe('apple-itunes-app meta data', () => {
    it('does not render apple-itunes-app meta data by default', async () => {
      const { container } = render(<NerdyHead metadata={mockMetadata} />);
      expect(container.querySelector('meta[name=apple-itunes-app]')).not.toBeInTheDocument();
    });

    it('renders apple-itunes-app meta data if the boolean is set', async () => {
      const { container } = render(
        <NerdyHead
          metadata={{
            ...mockMetadata,
            appleiTunesApp: true,
          }}
        />
      );
      expect(container.querySelector('meta[name=apple-itunes-app]')).toHaveAttribute(
        'content',
        'app-id=866311648'
      );
    });
  });
});
