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
import Page, { generateMetadata } from './page';

jest.mock('next/navigation');
jest.mock('@nrdy-marketing-engine/press-bar/src/press-bar', () => 'vt-press-bar');
jest.mock('./lazy-dynamic-page-content', () => 'vt-lazy-dynamic-page-content');
jest.mock('next/headers', () => ({
  cookies: () => ({ get: () => '01234' }),
  headers: jest.fn(() => new Headers()),
}));
jest.mock('../../helpers/fetch-page-data');
const mockFetchPageData = fetchPageData as jest.MockedFunction<typeof fetchPageData>;
jest.mock('../../../nme-page-fetch', () =>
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
jest.mock('../../helpers/fetch-page-data/fetch-subject');

describe('<Page />', () => {
  it('fetches data and renders', async () => {
    mockFetchPageData.mockResolvedValueOnce({
      ...mockPageData,
    });
    render(await Page({ params: { subject: 'calculus' } }));
    await waitFor(() => expect(mockFetchPageData).toHaveBeenCalled());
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
    (headers as jest.Mock).mockReturnValue(new Headers({ 'x-nme-path': '/calculus-tutors' }));

    mockFetchPageData.mockResolvedValueOnce({
      ...mockPageData,
      subjectData: mockSubjectData,
      tutorGallery: { ...mockTutorGallery, tutor_ids_total: 10 },
    });
    render(await Page({ params: { subject: 'calculus' }, searchParams: { page: '2' } }));
    expect(redirect).toHaveBeenCalledWith('/calculus-tutors');
  });

  it('displays the correct intl phone numbers /ca', async () => {
    (headers as jest.Mock).mockReturnValue(
      new Headers({ 'x-nme-path': '/ca/calculus-tutors', 'x-nme-route-intl': '/ca' })
    );

    mockFetchPageData.mockResolvedValueOnce({
      ...mockPageData,
      subjectData: mockSubjectData,
      tutorGallery: { ...mockTutorGallery, tutor_ids_total: 10 },
    });
    render(await Page({ params: { subject: 'calculus' } }));
    expect(document.body.innerHTML).toContain('6479522150');
  });

  it('displays the correct intl phone numbers /gb', async () => {
    (headers as jest.Mock).mockReturnValue(
      new Headers({ 'x-nme-path': '/ca/calculus-tutors', 'x-nme-route-intl': '/gb' })
    );

    mockFetchPageData.mockResolvedValueOnce({
      ...mockPageData,
      subjectData: mockSubjectData,
      tutorGallery: { ...mockTutorGallery, tutor_ids_total: 10 },
    });
    render(await Page({ params: { subject: 'calculus' } }));
    expect(document.body.innerHTML).toContain('+442033229665');
  });
});

describe('generateMetadata ', () => {
  it('generates metadata as expected', async () => {
    (headers as jest.Mock).mockReturnValue(
      new Headers({ 'x-nme-path': '/calculus-tutors', 'x-nme-route-subject': 'calculus' })
    );
    (fetchSubject as jest.Mock).mockResolvedValue({
      ...mockSubjectData,
      display_name: 'Calculus Tutors',
    });
    const metadata = await generateMetadata();
    expect(metadata.title).toEqual('Calculus Tutors');
    expect(metadata.description).toEqual('Tutoring');
    expect(metadata.alternates.canonical).toEqual('/calculus-tutors');
  });
});
