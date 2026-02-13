import { ApiFetchError } from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import fetchFutureQuoteData from '@nrdy-marketing-engine/future-quote/src/helpers/fetch-future-quote-data';
import getAudiencePath from '@nrdy-marketing-engine/future-quote/src/helpers/get-audience-path';
import NspContainers from '@nrdy-marketing-engine/nsp-component/src/nsp-containers';
import { render } from '@testing-library/react';
import { headers } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import nmePageFetch from '../nme-page-fetch';
import Page from './page';

jest.mock('@nrdy-marketing-engine/nsp-component/src/nsp-containers', () => jest.fn(() => ''));
jest.mock('@nrdy-marketing-engine/future-quote/src/helpers/fetch-future-quote-data', () =>
  jest.fn(() =>
    Promise.resolve([
      [{ id: 'quote' }],
      { id: 'lead', uuid: 'lead-uuid', sales_nugget_attributes: { sales_group: 'group1' } },
    ])
  )
);

const mockNmePageFetchResponse = {
  nmePage: {
    body: [],
    seoMetadata: {
      description: 'Page description',
      title: 'Page title',
    },
  },
};

jest.mock('../nme-page-fetch', () => jest.fn(async () => mockNmePageFetchResponse));
jest.mock('next/navigation', () => ({ notFound: jest.fn(), redirect: jest.fn() }));
jest.mock('next/headers', () => ({ headers: jest.fn(() => new Headers()) }));
jest.mock('@nrdy-marketing-engine/future-quote/src/helpers/get-audience-path', () =>
  jest.fn(() => '')
);

const mockFetchFutureQuoteData = fetchFutureQuoteData as jest.MockedFunction<
  typeof fetchFutureQuoteData
>;
const mockNmePageFetch = nmePageFetch as jest.Mock;
const mockHeaders = headers as jest.MockedFunction<typeof headers>;
const mockGetAudiencePath = getAudiencePath as jest.MockedFunction<typeof getAudiencePath>;

describe('<Page />', () => {
  it('fetches quotes, lead and renders', async () => {
    render(await Page());

    expect(mockNmePageFetch).toHaveBeenCalled();
    expect(mockGetAudiencePath).toHaveBeenCalledWith({
      id: 'lead',
      uuid: 'lead-uuid',
      sales_nugget_attributes: { sales_group: 'group1' },
    });
    expect(mockFetchFutureQuoteData).toHaveBeenCalled();

    expect(NspContainers).toHaveBeenCalledWith(
      {
        items: [],
        lead: { id: 'lead', uuid: 'lead-uuid', sales_nugget_attributes: { sales_group: 'group1' } },
        quotes: [{ id: 'quote' }],
      },
      {}
    );
  });

  it('returns not found if no page content', async () => {
    mockNmePageFetch.mockResolvedValueOnce({ nmePage: null });
    render(await Page());
    expect(notFound).toHaveBeenCalled();
  });

  it('redirects to quotes page if fetching item returns not found error', async () => {
    mockFetchFutureQuoteData.mockRejectedValueOnce(
      new ApiFetchError(
        'Error fetching data',
        'test-path',
        { status: 404 } as any,
        '{"errors":[{"title":"Not Found Error","detail":"Item with id=[1234] not found","status":"404"}]}\n'
      )
    );
    mockHeaders.mockReturnValue(new Headers({ 'x-nme-param-lead_id': '12345' }));
    render(await Page());
    expect(redirect).toHaveBeenCalledWith('https://www.example.com/quotes/?lead_id=12345&rc=off');
  });

  describe('when user is in an audience', () => {
    it('redirects to the audience path', async () => {
      mockHeaders.mockReturnValue(new Headers({ 'x-nme-path': '/nme/future-quote' }));
      mockGetAudiencePath.mockReturnValueOnce('/audience');

      render(await Page());

      expect(redirect).toHaveBeenCalledWith('https://www.example.com/nme/future-quote/audience');
    });

    it('does not redirect if audience path is the same as the current path', async () => {
      mockHeaders.mockReturnValue(new Headers({ 'x-nme-path': '/nme/future-quote/audience' }));
      mockGetAudiencePath.mockReturnValueOnce('/audience');

      render(await Page());

      expect(redirect).not.toHaveBeenCalled();
    });

    it('does not redirect if audience path is for an NSP page that does not exist', async () => {
      mockHeaders.mockReturnValue(new Headers({ 'x-nme-path': '/nme/future-quote' }));
      mockGetAudiencePath.mockReturnValueOnce('/audience-path');
      mockNmePageFetch.mockResolvedValueOnce(mockNmePageFetchResponse).mockResolvedValueOnce({});

      render(await Page());

      expect(redirect).not.toHaveBeenCalled();
    });

    it('appends params, if any', async () => {
      mockHeaders.mockReturnValue(
        new Headers({ 'x-nme-params': 'utm_source=google', 'x-nme-path': '/nme/future-quote' })
      );
      mockGetAudiencePath.mockReturnValueOnce('/audience-path');

      render(await Page());

      expect(redirect).toHaveBeenCalledWith(
        'https://www.example.com/nme/future-quote/audience-path?utm_source=google'
      );
    });
  });
});
