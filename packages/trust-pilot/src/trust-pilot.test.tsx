import '@testing-library/jest-dom';

import { Theme } from '@nrdy-marketing-engine/theming';
import { camelCase } from '@s-libs/micro-dash';
import { getByText, render } from '@testing-library/react';
import { TrustPilotVariant } from '../@types/schema';
import TrustPilot from './trust-pilot';
import TrustPilotContainer from './trust-pilot-container';

describe('TrustPilotContainer Component', () => {
  const variantData = {
    reviews: {
      'data-style-height': '240px',
      'data-template-id': '54ad5defc6454f065c28af8b',
    },
    grid: {
      'data-style-height': '500px',
      'data-template-id': '539adbd6dec7e10e686debee',
    },
    summary: {
      'data-style-height': '28px',
      'data-template-id': '5406e65db0d04a09e042d5fc',
    },
    micro_star: {
      'data-style-height': '28px',
      'data-style-width': '300px',
      'data-template-id': '5419b732fbfb950b10de65e5',
    },
  };

  const convertKebabCaseKeys = (key) => camelCase(key.replace('data', ''));

  Object.keys(variantData).forEach((variantName: TrustPilotVariant) => {
    it('renders a trustpilot container of each variant', async () => {
      const { getByRole } = render(<TrustPilotContainer variant={variantName} />);
      const divWrapper = getByRole('link', { name: 'Trustpilot' }).parentElement;
      const dataElements = Object.keys(variantData[variantName]);

      dataElements.forEach((element) => {
        expect(divWrapper.dataset[convertKebabCaseKeys(element)]).toEqual(
          variantData[variantName][element]
        );
      });
    });
  });

  it('renders the appropriate TrustPilot theme for the current background color', async () => {
    const tests = { dark: '#000000', light: '#ffffff' };
    for (const [theme, backgroundColor] of Object.entries(tests)) {
      const { container } = render(
        <Theme theme={{ backgroundColor }}>
          <TrustPilot />
        </Theme>
      );

      expect(getByText(container, 'Trustpilot').parentElement.dataset.theme).toEqual(theme);
    }
  });
});
