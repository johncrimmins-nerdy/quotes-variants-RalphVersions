import { track } from '@nrdy-marketing-engine/tracking';
import mockedWindowLocation from '@test/mocks/setups/mocked-window-location';
import trackFreemiumFormInteractions from './track-freemium-form-interactions';

jest.mock('@nrdy-marketing-engine/tracking');
const mockTrack = track as jest.MockedFunction<typeof track>;

describe('trackFreemiumFormInteractions', () => {
  mockedWindowLocation();

  describe('track is called without error', () => {
    beforeEach(() => {
      mockTrack.mockResolvedValue(undefined);
    });
    it('calls track with the correct arguments', () => {
      trackFreemiumFormInteractions('category', 'target', 'label', 'value');

      expect(mockTrack).toHaveBeenCalledWith('freemium_forms', {
        category: 'category',
        label: 'label',
        newrelicMetadata: {},
        request_id: expect.any(String),
        target: 'target',
        value: 'value',
      });
    });
  });

  describe('track errors out', () => {
    delete window['newrelic'];
    window['newrelic'] = {
      noticeError: jest.fn(),
    };

    beforeEach(() => {
      const error = new Error('test error');
      (track as jest.Mock).mockImplementation(() => {
        throw error;
      });
    });

    it('track call error occurs', () => {
      trackFreemiumFormInteractions('category', 'target', 'label', 'value');
      expect(window['newrelic'].noticeError).toHaveBeenCalledWith(new Error('test error'));
    });
  });
});
