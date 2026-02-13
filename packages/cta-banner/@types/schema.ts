import type Interpolation from '@nrdy-marketing-engine/interpolation/src/interpolation';

export interface CtaBannerProps {
  action?: string;
  ctaText?: string;
  href?: string;
  interpolation?: Interpolation;
  phoneNumber?: string;
  target?: string;
  text?: string;
  themeVersion: boolean;
}
