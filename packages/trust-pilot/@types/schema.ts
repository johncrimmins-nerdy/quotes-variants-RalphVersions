export interface TrustPilotContainerProps {
  _modelApiKey?: 'trustpilot_container';
  heading?: string;
  theme?: TrustPilotTheme;
  variant?: TrustPilotVariant;
}

export enum TrustPilotTheme {
  dark = 'dark',
  light = 'light',
}

export enum TrustPilotVariant {
  Grid = 'grid',
  MicroStar = 'micro_star',
  Reviews = 'reviews',
  Summary = 'summary',
}
