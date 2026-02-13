import { screens } from '@nrdy-marketing-engine/theming';
import { useMediaQuery } from '@nrdy-marketing-engine/use-media-query';
import useDeviceType, { DeviceType } from './use-device-type';

jest.mock('@nrdy-marketing-engine/use-media-query');
const useMediaQueryMock = useMediaQuery as jest.MockedFunction<typeof useMediaQuery>;

describe('useDeviceType', () => {
  describe('returns current device type', () => {
    it('desktop', () => {
      useMediaQueryMock.mockImplementation((screen, _) => [screen == screens.lg]);
      expect(useDeviceType()).toEqual(DeviceType.Desktop);
    });

    it('tablet', () => {
      useMediaQueryMock.mockImplementation((screen, _) => [screen == screens.md]);
      expect(useDeviceType()).toEqual(DeviceType.Tablet);
    });

    it('mobile', () => {
      useMediaQueryMock.mockImplementation((screen, _) => [screen == screens.sm]);
      expect(useDeviceType()).toEqual(DeviceType.Mobile);
    });
  });
});
