import { render, waitFor } from '@testing-library/react';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  mockCms,
  mockPageData,
  mockSubjectData,
  mockTutorGallery,
} from '../../__fixtures__/gallery-pages';
import fetchPageData from '../../helpers/fetch-page-data';
import fetchSubject from '../../helpers/fetch-page-data/fetch-subject';
import snakeCaseToTitlizedString from '../../helpers/snakecase-to-titlized-string';
import Page, { generateMetadata } from './page';

jest.mock('next/navigation');
jest.mock('next/headers', () => ({
  cookies: () => ({ get: () => '01234' }),
  headers: jest.fn(() => new Headers()),
}));
jest.mock('@nrdy-marketing-engine/press-bar/src/press-bar', () => 'vt-press-bar');
jest.mock('./lazy-dynamic-page-content', () => 'vt-lazy-dynamic-page-content');
jest.mock('../../helpers/fetch-page-data', () => ({
  __esModule: true,
  SUBJECT_GALLERY_PAGE_SIZE: 20,
  default: jest.fn(async () =>
    Promise.resolve({
      cms: {
        nmePage: {
          body: [],
          seoMetadata: {
            description: 'Tutoring',
            title: 'Cairo Math Tutors',
          },
        },
      },
      linkBlocks: {},
      linkPack: { links: [] },
      sessionReviews: [],
      tutorGallery: { subject_display_name: 'Math', tutors: [0, 1, 2, 3] },
    })
  ),
}));
const mockFetchPageData = fetchPageData as jest.MockedFunction<typeof fetchPageData>;
jest.mock('../../../nme-page-fetch', () =>
  jest.fn(async () =>
    Promise.resolve({
      nmePage: {
        body: [],
        seoMetadata: {
          description: 'Tutoring',
          title: 'Cairo Math Tutors',
        },
      },
    })
  )
);
jest.mock('../../helpers/fetch-page-data/fetch-subject');

describe('<Page />', () => {
  it('fetches data and renders', async () => {
    (headers as jest.Mock).mockReturnValue(
      new Headers({ 'x-nme-path': '/hong_kong/calculus-tutors' })
    );
    mockFetchPageData.mockResolvedValueOnce({
      ...mockPageData,
    });
    render(await Page({ params: { slug: ['hong_kong', 'calculus'] } }));
    await waitFor(() =>
      expect(mockFetchPageData).toHaveBeenCalledWith({ locale: 'hong_kong', subject: 'calculus' })
    );
    expect(redirect).not.toHaveBeenCalled();
    expect(document.querySelectorAll('vt-lazy-dynamic-page-content').length).toEqual(1);
  });

  it('redirects to tutors page if subject has no display name', async () => {
    mockFetchPageData.mockResolvedValueOnce({
      ...mockPageData,
      subjectData: { ...mockSubjectData, display_name: '' },
    });
    render(await Page());
    expect(redirect).toHaveBeenCalledWith('/tutors');
  });

  it('redirects to tutors page if subject is not published', async () => {
    mockFetchPageData.mockResolvedValueOnce({
      ...mockPageData,
      subjectData: { ...mockSubjectData, publish_tutoring_page: false },
    });
    render(await Page());
    expect(redirect).toHaveBeenCalledWith('/tutors');
  });

  it('redirects to tutors page if there is no content', async () => {
    mockFetchPageData.mockResolvedValueOnce({
      ...mockPageData,
      cms: {
        ...mockCms,
        mceContent: {
          seoBody: '',
          seoFooter: '',
          subjectBody: '',
          subjectFooter: '',
        },
      },
      tutorGallery: { ...mockTutorGallery, tutor_ids_total: 0, tutors: [] },
    });
    render(await Page());
    expect(redirect).toHaveBeenCalledWith('/tutors');
  });

  it('redirects to the first page if current page is beyond total pages', async () => {
    (headers as jest.Mock).mockReturnValue(
      new Headers({ 'x-nme-path': '/adelaide-australia/calculus-tutors' })
    );

    mockFetchPageData.mockResolvedValue({
      ...mockPageData,
      subjectData: mockSubjectData,
      tutorGallery: { ...mockTutorGallery, tutor_ids_total: 10 },
    });
    render(
      await Page({
        params: { slug: ['adelaide-australia', 'calculus'] },
        searchParams: { page: '2' },
      })
    );
    expect(redirect).toHaveBeenCalledWith('/adelaide-australia/calculus-tutors');
  });
});

describe('generateMetadata', () => {
  it('generates metadata', async () => {
    (fetchSubject as jest.Mock).mockReturnValue({ display_name: 'Math' });
    (headers as jest.Mock).mockReturnValueOnce(
      new Headers({ 'x-nme-path': '/cairo/math-tutors', 'x-nme-route-subject': 'math' })
    );
    const metadata = await generateMetadata();
    expect(metadata.title).toEqual('Cairo Math Tutors');
  });
});

describe('snakeCaseToTitlizedString', () => {
  it('generates plaintext city name', () => {
    const locale = 'abu_dhabi';
    const cityName = snakeCaseToTitlizedString(locale);
    expect(cityName).toEqual('Abu Dhabi');
  });

  it('generates plaintext subject name', () => {
    const subject = 'calculus';
    const subjectName = snakeCaseToTitlizedString(subject);
    expect(subjectName).toEqual('Calculus');
  });

  it('generates plaintext subject name with word and', () => {
    const subject = 'calculus_and_trigonometry';
    const subjectName = snakeCaseToTitlizedString(subject);
    expect(subjectName).toEqual('Calculus and Trigonometry');
  });

  it('generates plaintext subject name with special char', () => {
    const subject = 'calculus_&_trigonometry';
    const subjectName = snakeCaseToTitlizedString(subject);
    expect(subjectName).toEqual('Calculus & Trigonometry');
  });
});
