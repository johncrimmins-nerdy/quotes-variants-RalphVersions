import { dataLayerPush } from '@nrdy-marketing-engine/gtm/src/data-layer-actions';
import { track } from '@nrdy-marketing-engine/tracking/src/track';
import { renderHook } from '@testing-library/react';
import SeoSplitTestDataPusher from './index';

jest.mock('@nrdy-marketing-engine/gtm/src/data-layer-actions');

const mockDataLayerPush = dataLayerPush as jest.MockedFunction<typeof dataLayerPush>;

const mockData = {
  url: '/german-tutors',
  subject: 'german',
  vt_type: 'tutor gallery',
  location: '',
  page_type: 'subject',
  segment: 'b',
};

jest.mock('@nrdy-marketing-engine/tracking/src/track', () => ({
  track: jest.fn(),
}));

describe('SeoSplitTestDataPusher', () => {
  it('pushes data to the dataLayer if datalayer is defined and there is data', () => {
    (window as any).dataLayer = [];
    renderHook(() => SeoSplitTestDataPusher({ data: mockData }));
    expect(mockDataLayerPush).toHaveBeenCalledWith('seoLookupEvent', mockData);
    expect(track).toHaveBeenCalledWith('dataLayer_success', {
      category: 'dataLayer',
      label: 'dataLayer found, pushing values',
      value: mockData.segment,
    });
    expect(track).toHaveBeenCalledWith('seoLookupEvent', {
      category: 'seo',
      label: 'seoLookupEvent',
      value: mockData.segment,
    });
    (window as any).dataLayer = undefined;
  });

  it('pushes value of none to dataLayer if no data passed', () => {
    (window as any).dataLayer = [];
    renderHook(() => SeoSplitTestDataPusher({ data: null }));
    expect(mockDataLayerPush).toHaveBeenCalled();
    expect(track).toHaveBeenCalledWith('dataLayer_success', {
      category: 'dataLayer',
      label: 'dataLayer found, pushing values',
      value: 'none',
    });
    (window as any).dataLayer = undefined;
  });

  it('does not push data to the dataLayer if the dataLayer is not defined', () => {
    (window as any).dataLayer = undefined;
    renderHook(() => SeoSplitTestDataPusher({ data: mockData }));
    expect(track).toHaveBeenCalledWith('dataLayer_error', {
      category: 'dataLayer',
      label: 'dataLayer not found',
      value: mockData.segment,
    });
    expect(mockDataLayerPush).not.toHaveBeenCalled();
  });
});
