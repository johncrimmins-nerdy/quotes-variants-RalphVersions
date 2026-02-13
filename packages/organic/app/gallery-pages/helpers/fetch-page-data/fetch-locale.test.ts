import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import fetchLocale from './fetch-locale';

jest.mock('@nrdy-marketing-engine/api-fetch/src/api-fetch');
const mockApiFetch = apiFetch as jest.Mock;

jest.mock('next/headers', () => ({
  headers: jest.fn().mockReturnValue(new Headers()),
}));

describe('fetchLocale', () => {
  it('should fetch locale directory', async () => {
    const locale = 'seattle';
    const response = {
      data: {
        locale: {
          display: 'Seattle',
        },
      },
    };

    mockApiFetch.mockResolvedValue(response);

    const result = await fetchLocale({ locale });
    expect(result).toEqual(expect.objectContaining(response.data.locale));
    expect(result.toString()).toEqual(response.data.locale.display);
    expect(apiFetch).toHaveBeenCalledWith(`/vtwa/v1/locale_directory/lookup?locale=${locale}`);
  });

  it('should fetch locale directory if params other than locale are present', async () => {
    const locale = 'seattle';
    const geoId = '1234';
    const locInterestMs = '1234';
    const locPhysicalMs = '1234';

    const response = {
      data: {
        locale: {
          display: 'Seattle',
        },
      },
    };

    mockApiFetch.mockResolvedValue(response);

    const result = await fetchLocale({ geoId, locInterestMs, locPhysicalMs, locale });
    expect(result).toEqual(expect.objectContaining(response.data.locale));
    expect(apiFetch).toHaveBeenCalledWith(
      `/vtwa/v1/locale_directory/lookup?locale=${locale}&geoid=${geoId}&loc_interest_ms=${locInterestMs}&loc_physical_ms=${locPhysicalMs}`
    );
  });

  it('should return null if apiFetch fails', async () => {
    const locale = 'delaware';
    mockApiFetch.mockRejectedValue(new Error('No one lives in Delaware'));

    const result = await fetchLocale({ locale });
    expect(result).toBeNull();
  });
});
