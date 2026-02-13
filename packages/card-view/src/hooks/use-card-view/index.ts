import { DeviceType, useDeviceType } from '@nrdy-marketing-engine/use-device-type';

interface UseCardViewProps {
  desktopColumns?: 1 | 2 | 3 | 4 | 5 | 6;
  desktopView?: 'grid' | 'carousel';
  mobileColumns?: 1 | 2 | 3 | 4 | 5 | 6;
  mobileView?: 'grid' | 'carousel';
  tabletColumns?: 1 | 2 | 3 | 4 | 5 | 6;
  tabletView?: 'grid' | 'carousel';
}

export default function useCardView({
  desktopColumns = 3,
  desktopView = 'grid',
  mobileColumns = 1,
  mobileView = 'carousel',
  tabletColumns = mobileColumns,
  tabletView = mobileView,
}: UseCardViewProps = {}) {
  switch (useDeviceType()) {
    case DeviceType.Desktop:
      return { columns: desktopColumns, spaceBetween: 24, view: desktopView };
    case DeviceType.Tablet:
      return { columns: tabletColumns, spaceBetween: 24, view: tabletView };
    default:
      return { columns: mobileColumns, spaceBetween: 12, view: mobileView };
  }
}
