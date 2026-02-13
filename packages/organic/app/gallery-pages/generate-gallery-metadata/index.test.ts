import generateNspMetadata from '@nrdy-marketing-engine/head/src/generate-nsp-meta-data';
import { headers } from 'next/headers';
import generateGalleryMetadata from '.';
import fetchLocale from '../helpers/fetch-page-data/fetch-locale';
import fetchSubject from '../helpers/fetch-page-data/fetch-subject';

jest.mock('@nrdy-marketing-engine/head/src/generate-nsp-meta-data');
jest.mock('next/headers');
jest.mock('../helpers/fetch-page-data/fetch-subject');
jest.mock('../helpers/fetch-page-data/fetch-locale');

describe('generateGalleryMetadata', () => {
  const mockGenerateNspMetadata = generateNspMetadata as jest.MockedFunction<
    typeof generateNspMetadata
  >;
  const mockHeaders = headers as jest.MockedFunction<typeof headers>;

  const mockMeta = {
    description: 'mock description',
    openGraph: {
      title: 'mock og title',
    },
    title: 'mock title',
  };

  beforeEach(() => {
    mockGenerateNspMetadata.mockResolvedValue(mockMeta);
    mockHeaders.mockReturnValue(new Headers({ 'x-nme-route-subject': 'mock subject' }));
  });

  it('calls generateNspMetadata', async () => {
    await generateGalleryMetadata();
    expect(mockGenerateNspMetadata).toHaveBeenCalledTimes(1);
  });

  it('fetches data', async () => {
    await generateGalleryMetadata();

    expect(fetchSubject).toHaveBeenCalledTimes(1);
    expect(fetchLocale).toHaveBeenCalledTimes(1);
  });

  it('returns interpolated metadata', async () => {
    (fetchSubject as jest.Mock).mockResolvedValue({ display_name: 'Mock Subject' } as any);
    (fetchLocale as jest.Mock).mockResolvedValue({ display: 'Mock Place' } as any);
    mockGenerateNspMetadata.mockResolvedValue({
      ...mockMeta,
      description: 'Best tutors for %subject.display_name% in %locale.display%',
      title: 'Tutors for %subject.display_name% in %locale.display%',
    });

    const result = await generateGalleryMetadata();

    expect(result).toEqual({
      description: 'Best tutors for Mock Subject in Mock Place',
      openGraph: {
        title: 'Tutors for Mock Subject in Mock Place',
      },
      title: 'Tutors for Mock Subject in Mock Place',
    });
  });
});
