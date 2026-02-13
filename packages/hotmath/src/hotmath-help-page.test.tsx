import { internalLinksMock } from '@test/mocks/vtwa/internal-links-mock';
import { render } from '@testing-library/react';
import fetch from 'jest-fetch-mock';
import HotmathHelpPage, { generateHotmathMetadata } from './hotmath-help-page';

jest.mock('@nrdy-marketing-engine/use-media-query', () => ({
  useMediaQuery: jest.fn().mockReturnValue([true, jest.fn()]),
}));

beforeEach(() => {
  fetch.mockResponse(JSON.stringify({ data: internalLinksMock }));
});

jest.mock('@nrdy-marketing-engine/navbar', () => ({
  Navbar: () => 'vt-navbar',
}));

describe('HotmathPage', () => {
  const hotmathContent = {
    __typename: 'HtmlContainerRecord',
    _modelApiKey: 'html_container',
    content:
      '<img src="/assets/vt-hotmath-legacy/test.gif" data-testid="img" alt="test"> <p>Hello world!</p>',
    theme: {},
  };

  const nspData = {
    hotmathPage: {
      body: [hotmathContent],
      seoMetadata: { title: 'Title' },
      slug: 'page',
    },
  };

  it('renders a Hotmath Page', async () => {
    const { findByText } = render(<HotmathHelpPage nspData={nspData} />);
    expect(await findByText('Hello world!')).toBeInTheDocument();
  });

  it('modifies content to work better', async () => {
    const { findByTestId } = render(<HotmathHelpPage nspData={nspData} />);
    const img = await findByTestId('img');
    expect(img.getAttribute('src')).toMatch('/assets/vt-hotmath-legacy/test.gif');
  });

  it('converts svg to img', async () => {
    const { container } = render(
      <HotmathHelpPage
        nspData={{
          hotmathPage: {
            ...nspData.hotmathPage,
            body: [
              {
                __typename: 'HtmlContainerRecord',
                _modelApiKey: 'html_container',
                content:
                  '<mjx-container class="MathJax" jax="SVG"><svg style="display: block" xmlns="xmlns" width="50px" height="50px"></svg></mjx-container>',
                theme: {},
              },
            ],
          },
        }}
      />
    );
    expect(container.querySelector('img[src^="data:image"]')).toBeInTheDocument();
  });
});

describe('generateHotmathMetadata', () => {
  it('returns metadata for a hotmath page with languages', async () => {
    const metadata = await generateHotmathMetadata(
      {
        hotmathPage: { body: [], seoMetadata: { title: 'Title' }, slug: 'page' },
      },
      'spanish'
    );

    expect(metadata).toEqual({
      alternates: {
        canonical: '/hotmath/page',
        languages: {
          es: '/hotmath/spanish',
          'x-default': '/hotmath/page',
        },
      },
      description:
        'Varsity Tutors connects you to top tutors through its award-winning live learning platform for private in-home or online tutoring in your area.',
      icons: {
        apple:
          'https://assets2.vtstaging.com/vt-ecom/images/basics/favicons/varsity-tutors/apple-touch-icon.png',
        icon: [
          'https://assets2.vtstaging.com/vt-ecom/images/basics/favicons/varsity-tutors/favicon.ico',
          'https://assets2.vtstaging.com/vt-ecom/images/basics/favicons/varsity-tutors/favicon.png',
        ],
      },
      other: {
        lang: 'en',
        google: 'notranslate',
      },
      robots: 'noindex, nofollow',
      title: 'Title',
    });
  });

  it('returns metadata for a hotmath page', async () => {
    const metadata = await generateHotmathMetadata({
      hotmathPage: { body: [], seoMetadata: { title: 'Title' }, slug: 'page' },
    });

    expect(metadata).toEqual({
      alternates: {
        canonical: '/hotmath/page',
        languages: {},
      },
      description:
        'Varsity Tutors connects you to top tutors through its award-winning live learning platform for private in-home or online tutoring in your area.',
      icons: {
        apple:
          'https://assets2.vtstaging.com/vt-ecom/images/basics/favicons/varsity-tutors/apple-touch-icon.png',
        icon: [
          'https://assets2.vtstaging.com/vt-ecom/images/basics/favicons/varsity-tutors/favicon.ico',
          'https://assets2.vtstaging.com/vt-ecom/images/basics/favicons/varsity-tutors/favicon.png',
        ],
      },
      other: {
        lang: 'en',
        google: 'notranslate',
      },
      robots: 'noindex, nofollow',
      title: 'Title',
    });
  });
});
