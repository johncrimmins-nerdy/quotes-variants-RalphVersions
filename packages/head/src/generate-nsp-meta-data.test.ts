import type { CmsResult } from '@nrdy-marketing-engine/nsp';
import nmePageFetch from '@nrdy-marketing-engine/organic/app/nme-page-fetch';
import { Icons } from 'next/dist/lib/metadata/types/metadata-types';
import { headers } from 'next/headers';
import generateNspMetadata from './generate-nsp-meta-data';

jest.mock('next/headers');
jest.mock('@nrdy-marketing-engine/organic/app/nme-page-fetch');

const mockHeaders = headers as jest.MockedFunction<typeof headers>;
const mockNmePageFetch = nmePageFetch as jest.MockedFunction<typeof nmePageFetch>;

jest.mock(
  '@nrdy-marketing-engine/organic/app/gallery-pages/helpers/fetch-page-data/fetch-locale',
  () =>
    jest.fn(() => {
      return Promise.resolve({
        display: 'Singapore',
      });
    })
);

jest.mock(
  '@nrdy-marketing-engine/organic/app/gallery-pages/helpers/fetch-page-data/fetch-subject',
  () =>
    jest.fn(() => {
      return Promise.resolve({
        display_name: 'Math',
      });
    })
);

const defaultData: CmsResult = {
  nmePage: {
    abTests: [],
    body: [],
    indexable: false,
    leadForm: {
      slug: 'form',
    },
    seoMetadata: {
      description: 'description',
      title: 'title',
    },
    slug: 'page',
  },
};

describe('generateNspMetadata', () => {
  const assetsHost = process.env.NEXT_PUBLIC_ASSETS_DOMAIN || '';

  beforeEach(() => {
    mockHeaders.mockReturnValue(new Headers({ 'x-nme-path': '/page', 'x-nsp-slug': 'page' }));
    mockNmePageFetch.mockResolvedValue(defaultData);
  });

  afterEach(() => {
    process.env.NEXT_PUBLIC_INDEXABLE = '';
    process.env.NEXT_PUBLIC_ASSETS_DOMAIN = assetsHost;
  });

  const expectedMetadataResult = {
    alternates: {
      canonical: '/page',
    },
    description: 'description',
    icons: {
      apple:
        'https://assets2.vtstaging.com/vt-ecom/images/basics/favicons/varsity-tutors/apple-touch-icon.png',
      icon: [
        'https://assets2.vtstaging.com/vt-ecom/images/basics/favicons/varsity-tutors/favicon.ico',
        'https://assets2.vtstaging.com/vt-ecom/images/basics/favicons/varsity-tutors/favicon.png',
      ],
    },
    metadataBase: new URL('https://www.example.com'),
    openGraph: {
      title: 'title',
      type: 'website',
      url: '/page',
    },
    other: {
      language: 'en',
      'msapplication-TileImage':
        'https://assets2.vtstaging.com/vt-ecom/images/basics/favicons/varsity-tutors/msapplication-tile.png',
      'nsp-slug': 'page',
      'nsp-slug-type': 'nme_page',
      'production-robots': 'noindex, nofollow',
    },
    robots: 'noindex, nofollow',
    title: 'title',
  };

  it('returns metadata for a page', async () => {
    const result = await generateNspMetadata();

    expect(result).toEqual(expectedMetadataResult);
  });

  it('links icons to the assets server', async () => {
    process.env.NEXT_PUBLIC_ASSETS_DOMAIN = 'https://assets2.example.com/absolute/path';
    const result = await generateNspMetadata({ nspData: defaultData, path: '/page' });
    expect((result.icons as Icons).apple).toEqual(
      'https://assets2.example.com/vt-ecom/images/basics/favicons/varsity-tutors/apple-touch-icon.png'
    );

    process.env.NEXT_PUBLIC_ASSETS_DOMAIN = '';
    const resultNoAssetsHost = await generateNspMetadata({ nspData: defaultData, path: '/page' });
    expect((resultNoAssetsHost.icons as Icons).apple).toEqual(
      '/vt-ecom/images/basics/favicons/varsity-tutors/apple-touch-icon.png'
    );
  });

  it('noindexes on staging always even if indexing on production', async () => {
    mockNmePageFetch.mockResolvedValue({
      nmePage: { ...defaultData.nmePage, indexable: true },
    });

    const result = await generateNspMetadata();
    expect(result.other['production-robots']).toEqual('');
    expect(result.robots).toEqual('noindex, nofollow');
  });

  it('can change the language', async () => {
    const result = await generateNspMetadata({ language: 'fr' });
    expect(result.other.language).toEqual('fr');
  });

  it('can add an opengraph image', async () => {
    mockNmePageFetch.mockResolvedValue({
      nmePage: {
        ...defaultData.nmePage,
        seoMetadata: {
          ...defaultData.nmePage.seoMetadata,
          image: {
            url: 'https://www.example.com/image.png',
          },
        },
      },
    });

    const result = await generateNspMetadata();
    expect(result.openGraph.images).toEqual(['https://www.example.com/image.png']);
  });

  it('can be a multi-locale page', async () => {
    const result = await generateNspMetadata({ multilocale: true });

    expect(result.alternates).toEqual({
      canonical: '/page',
      languages: {
        'en-CA': '/ca/page',
        'en-GB': '/gb/page',
        'x-default': '/page',
      },
    });
  });

  it('can be a multi-locale page with nme prefix', async () => {
    mockHeaders.mockReturnValueOnce(
      new Headers({ 'x-nme-path': '/nme/page', 'x-nsp-slug': 'nme/page' })
    );
    const result = await generateNspMetadata({ multilocale: true });

    expect(result.alternates).toEqual({
      canonical: '/nme/page',
      languages: {
        'en-CA': '/nme/ca/page',
        'en-GB': '/nme/gb/page',
        'x-default': '/nme/page',
      },
    });
  });

  it('understands multi-locale for a page rendering at a localized path', async () => {
    mockHeaders.mockReturnValue(new Headers({ 'x-nme-path': '/ca/page', 'x-nsp-slug': 'page' }));
    const result = await generateNspMetadata({ multilocale: true });

    expect(result.alternates).toEqual({
      canonical: '/ca/page',
      languages: {
        'en-CA': '/ca/page',
        'en-GB': '/gb/page',
        'x-default': '/page',
      },
    });
  });

  it('returns undefined if there is no nsp page', async () => {
    mockNmePageFetch.mockResolvedValue({});

    const result = await generateNspMetadata();
    expect(result).toEqual(undefined);
  });

  describe('on production indexable site', () => {
    beforeEach(() => {
      process.env.NEXT_PUBLIC_INDEXABLE = 'true';
    });

    it('indexes if set', async () => {
      mockNmePageFetch.mockResolvedValue({
        nmePage: { ...defaultData.nmePage, indexable: true },
      });

      const result = await generateNspMetadata();
      expect(result.robots).toBeFalsy();
      expect(result.other['production-robots']).toBeUndefined();
    });

    it('noindexes if set', async () => {
      mockNmePageFetch.mockResolvedValue({
        nmePage: { ...defaultData.nmePage, indexable: false },
      });

      const result = await generateNspMetadata();
      expect(result.robots).toEqual('noindex, nofollow');
      expect(result.other['production-robots']).toBeUndefined();
    });
  });
});
