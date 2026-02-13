import { MetadataProps } from '@nrdy-marketing-engine/nerdy-head/@types/schema';
import { ThemeProps } from '@nrdy-marketing-engine/theming/@types/theme-props';
import { ComponentType, ReactNode } from 'react';

export interface LayoutProps {
  children: ReactNode;
  hideFooter?: boolean;
  hideNavbar?: boolean;
  initialPageProps?: Record<string, any>;
  lazy?: boolean;
  mainClassName?: string;
  metadata: MetadataProps;
  newRelicApplicationID?: string | number;
  newRelicLicenseKey?: string | number;
  path: string;
  renderFooter?: ComponentType;
  theme?: ThemeProps;
}
