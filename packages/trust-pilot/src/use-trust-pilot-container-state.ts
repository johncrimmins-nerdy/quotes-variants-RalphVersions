import useThemeContext from '@nrdy-marketing-engine/theming/src/use-theme-context';
import { useEffect, useRef } from 'react';
import { TrustPilotTheme, TrustPilotVariant } from '../@types/schema';

const useTrustPilotContainerState = ({ variant }: { variant: TrustPilotVariant }) => {
  const ref = useRef();
  const themeContext = useThemeContext();
  const theme = themeContext.theme.isDarkBackground ? TrustPilotTheme.dark : TrustPilotTheme.light;

  useEffect(() => {
    // load trust pilot dynamically in case component is rebuilt
    window['Trustpilot']?.loadFromElement(ref.current);
  });

  const variantProps = {
    reviews: {
      'data-style-height': '240px',
      'data-style-width': '100%',
      'data-template-id': '54ad5defc6454f065c28af8b',
    },
    grid: {
      'data-style-height': '500px',
      'data-style-width': '100%',
      'data-template-id': '539adbd6dec7e10e686debee',
    },
    summary: {
      'data-style-height': '28px',
      'data-style-width': '100%',
      'data-template-id': '5406e65db0d04a09e042d5fc',
    },
    micro_star: {
      'data-style-height': '28px',
      'data-style-width': '300px',
      'data-template-id': '5419b732fbfb950b10de65e5',
    },
  };

  return {
    wrapperProps: variantProps[variant],
    ref,
    theme,
  };
};

export default useTrustPilotContainerState;
