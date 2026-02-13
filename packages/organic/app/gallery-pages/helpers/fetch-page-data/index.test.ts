import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import fetchLinkBlocks from '@nrdy-marketing-engine/internal-links/src/fetch-link-blocks';
import nmePageFetch from '@nrdy-marketing-engine/organic/app/nme-page-fetch';
import { headers } from 'next/headers';
import fetchPageData from '.';

jest.mock('@nrdy-marketing-engine/api-fetch/src/api-fetch', () =>
  jest.fn(() => Promise.resolve({}))
);

jest.mock('@nrdy-marketing-engine/internal-links/src/fetch-link-blocks', () =>
  jest.fn(() => Promise.resolve([]))
);

jest.mock('../../../nme-page-fetch', () => jest.fn(() => Promise.resolve({})));
jest.mock('next/headers');

const mockHeaders = ({ page, slug }: { page?: number; slug?: string }) => {
  (headers as jest.Mock).mockReturnValue(
    new Headers({ 'x-nme-param-page': page ? String(page) : '', 'x-nsp-slug': slug })
  );
};

describe('fetchPageData', () => {
  it('calls apiFetch with the correct params', async () => {
    mockHeaders({ page: 2, slug: 'nme_page/calculus-tutors' });
    await fetchPageData({ subject: 'calculus' });
    expect(apiFetch).toHaveBeenCalledWith('/v1/seo-read/link-pack/?slug=%2Fcalculus-tutors');
    expect(apiFetch).toHaveBeenCalledWith(
      '/vtwa/v1/tutor_galleries/lookup?page=2&subject=calculus&per_page=20'
    );
  });

  it('calls apiFetch with the correct params for intlHeavy', async () => {
    mockHeaders({ page: 2, slug: 'nme_page/calculus-tutors' });
    await fetchPageData({ subject: 'calculus', locale: 'ca' });
    expect(apiFetch).toHaveBeenCalledWith(
      '/vtwa/v1/tutor_galleries/lookup?country_code=ca&page=2&subject=calculus&per_page=20'
    );
  });

  it('calls fetchLinkBlocks with the correct params', async () => {
    mockHeaders({ slug: 'nme_page/calculus-tutors' });
    await fetchPageData({ subject: 'calculus' });
    expect(fetchLinkBlocks).toHaveBeenCalledWith('/calculus-tutors');
  });

  it('calls nmePageFetch with the correct params', async () => {
    mockHeaders({ slug: 'nme_page/:subject-tutors' });
    await fetchPageData({ subject: 'calculus' });
    expect(nmePageFetch).toHaveBeenCalledWith({
      queries: [{ model: 'mce_content', slug: 'calculus-tutors' }],
    });
  });

  it('calls nmePageFetch with the correct params for intl light', async () => {
    mockHeaders({ slug: 'nme_page/intl-light' });
    await fetchPageData({ locale: 'cairo-egypt', subject: 'math' });
    expect(nmePageFetch).toHaveBeenCalledWith({
      queries: [
        {
          model: 'mce_content',
          slug: 'cairo-egypt/math-tutors',
        },
      ],
    });
  });

  it('uses the locale API result to fetch the correct gallery', async () => {
    (apiFetch as jest.Mock).mockImplementation((path: string) => {
      if (path.includes('locale_directory'))
        return Promise.resolve({ data: { locale: { id: 123 } } });

      return Promise.resolve({});
    });

    mockHeaders({ slug: 'nme_page/intl-light' });
    await fetchPageData({ locale: 'cairo-egypt', subject: 'math' });
    expect(apiFetch).toHaveBeenCalledWith('/vtwa/v1/locale_directory/lookup?locale=cairo-egypt');
    expect(apiFetch).toHaveBeenCalledWith(
      '/vtwa/v1/tutor_galleries/lookup?country_code=cairo-egypt&locale_id=123&page=1&subject=math&per_page=20'
    );
  });

  it('should handle API errors safely, returning blank objects', async () => {
    (apiFetch as jest.Mock).mockRejectedValue(new Error('API fetch error'));
    (fetchLinkBlocks as jest.MockedFunction<typeof fetchLinkBlocks>).mockResolvedValueOnce({
      international_ls_tutoring_links: [],
      international_ls_tutoring_title: null,
      lo_tutoring_links: [],
      lo_tutoring_title: null,
      ls_tutoring_links: [],
      ls_tutoring_title: null,
      subject_links: [],
      subject_title: null,
    });
    (nmePageFetch as jest.Mock).mockRejectedValue(new Error('NME fetch error'));

    mockHeaders({ slug: 'nme_page/:subject-tutors' });
    const result = await fetchPageData({ subject: 'calculus' });
    expect(result.linkList.lo_tutoring_links).toEqual([]);
    expect(result.cms).toEqual({});
    expect(result.sessionReviews).toEqual([]);
    expect(result.tutorGallery).toBeNull();
  });

  it('should handle API errors safely, returning blank objects for intl light', async () => {
    (apiFetch as jest.Mock).mockRejectedValue(new Error('API fetch error'));
    (fetchLinkBlocks as jest.MockedFunction<typeof fetchLinkBlocks>).mockResolvedValueOnce({
      international_ls_tutoring_links: [],
      international_ls_tutoring_title: null,
      lo_tutoring_links: [],
      lo_tutoring_title: null,
      ls_tutoring_links: [],
      ls_tutoring_title: null,
      subject_links: [],
      subject_title: null,
    });
    (nmePageFetch as jest.Mock).mockRejectedValue(new Error('NME fetch error'));

    mockHeaders({ slug: 'nme_page/intl-light' });
    const result = await fetchPageData({
      locale: 'cairo-egypt',
      subject: 'math',
    });
    expect(result.linkList.lo_tutoring_links).toEqual([]);
    expect(result.cms).toEqual({});
    expect(result.sessionReviews).toEqual([]);
    expect(result.tutorGallery).toBeNull();
  });

  it('should return a promised object', async () => {
    mockHeaders({ slug: 'nme_page/:subject-tutors' });
    const result = await fetchPageData({ subject: 'calculus' });
    expect(Object.keys(result)).toEqual([
      'cms',
      'linkList',
      'localeData',
      'sessionReviews',
      'subjectData',
      'tutorGallery',
    ]);
  });
});
