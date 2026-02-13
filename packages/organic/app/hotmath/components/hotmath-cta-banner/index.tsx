import { CTABanner } from '@nrdy-marketing-engine/cta-banner';
import Interpolation from '@nrdy-marketing-engine/interpolation/src/interpolation';
import serverSideInterpolation from '@nrdy-marketing-engine/interpolation/src/server-side-interpolation';
import NspContainerProvider from '@nrdy-marketing-engine/nsp-component/src/nsp-container-provider';
import ThemedComponents from '@nrdy-marketing-engine/theming/src/themed-components';

export default function HotmathCtaBanner({
  interpolation = serverSideInterpolation(),
}: {
  interpolation?: Interpolation;
} = {}) {
  // TODO: CTABanner should not need us to define a theme for it to work, but the current implementation requires it,
  // otherwise we get a visual bug on hovering over the button. We need to fix this in the CTABanner component,
  // then we can remove the theme from here.

  const theme = {
    backgroundColor: {
      hex: '#4a4bb6',
    },
    linkColor: {
      hex: '#fff',
    },
    primaryColor: {
      hex: '#fff',
    },
    secondaryColor: {
      hex: '#1d192c',
    },
    textColor: {
      hex: '#fff',
    },
  };

  return (
    <ThemedComponents>
      <NspContainerProvider spaced={false} sticky theme={theme}>
        <CTABanner
          ctaText="Join for Free"
          href={`/membership/signup?vtintref=%path%&subject=%subject%`}
          interpolation={interpolation}
          text="Become a math whiz with AI Tutoring, Practice Questions & more."
          themeVersion={false}
        />
      </NspContainerProvider>
    </ThemedComponents>
  );
}
