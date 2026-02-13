import { useMediaQuery } from '@nrdy-marketing-engine/use-media-query';

export enum DeviceType {
  Desktop,
  Tablet,
  Mobile,
}

const { screens } = require('@nrdy-marketing-engine/theming/src/screens');

/**
 * A hook that runs on the client side and returns the current device type:
 * Desktop, Tablet or Mobile. This is a less granular, more device-specific
 * hook than useMediaQuery, and allows us to consolidate what device type means
 * in terms of media queries.
 *
 * @param defaultValue The default deviceType to assume for server-side rendering.
 */
export default function useDeviceType(defaultValue = DeviceType.Desktop): DeviceType {
  const [isDesktop] = useMediaQuery(screens.lg, defaultValue === DeviceType.Desktop);

  const [isTabletOrDesktop] = useMediaQuery(
    screens.md,
    [DeviceType.Desktop, DeviceType.Tablet].includes(defaultValue)
  );

  if (isDesktop) return DeviceType.Desktop;
  if (isTabletOrDesktop) return DeviceType.Tablet;
  return DeviceType.Mobile;
}
