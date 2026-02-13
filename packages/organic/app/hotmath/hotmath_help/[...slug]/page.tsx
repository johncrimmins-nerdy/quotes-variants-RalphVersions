import type { NspComponentProps } from '@nrdy-marketing-engine/nsp-component';
import type { Metadata } from 'next';

import CTABanner from '@nrdy-marketing-engine/cta-banner/src/cta-banner';
import HotmathHelpPage, {
  generateHotmathMetadata,
} from '@nrdy-marketing-engine/hotmath/src/hotmath-help-page';
import HotmathTitle from '@nrdy-marketing-engine/hotmath/src/hotmath-title';
import { LinkContainers } from '@nrdy-marketing-engine/internal-links';
import fetchLinkBlocks from '@nrdy-marketing-engine/internal-links/src/fetch-link-blocks';
import serverSideInterpolation from '@nrdy-marketing-engine/interpolation/src/server-side-interpolation';
import NspContainerProvider from '@nrdy-marketing-engine/nsp-component/src/nsp-container-provider';
import NspDataWrapper from '@nrdy-marketing-engine/nsp/src/nsp-data-wrapper';
import nmePageFetch, {
  lightweightNmePageFetch,
} from '@nrdy-marketing-engine/organic/app/nme-page-fetch';
import ThemedComponents from '@nrdy-marketing-engine/theming/src/themed-components';
import { notFound } from 'next/navigation';
import { ComponentProps } from 'react';
import HotmathCtaBanner from '../../components/hotmath-cta-banner';

const isCtaBanner = (props: NspComponentProps): props is ComponentProps<typeof CTABanner> =>
  props.__typename === 'CtaBannerRecord';

export async function generateMetadata(): Promise<Metadata> {
  const hotmathMetadata = await generateHotmathMetadata(
    await nmePageFetch(),
    await lightweightNmePageFetch()
  );
  return hotmathMetadata;
}

export default async function Page(
  { params: { slug } }: { params: { slug: string[] } } = { params: { slug: [] } }
) {
  const path = `/hotmath/hotmath_help/${slug.join('/')}`;
  const data = new NspDataWrapper(await nmePageFetch());
  if (!data?.page) return notFound();

  const linkBlocks = await fetchLinkBlocks(path);

  const ctaBanner = data.body
    .map((props) => (isCtaBanner(props) ? props : null))
    .filter((props) => props)
    .at(0);

  const interpolation = serverSideInterpolation(data.interpolationVars);

  return (
    <>
      {ctaBanner ? (
        <ThemedComponents>
          <NspContainerProvider spaced={false} sticky={ctaBanner.sticky} theme={ctaBanner.theme}>
            <CTABanner {...ctaBanner} interpolation={interpolation} />
          </NspContainerProvider>
        </ThemedComponents>
      ) : (
        <HotmathCtaBanner interpolation={interpolation} />
      )}
      <HotmathTitle />
      <HotmathHelpPage nspData={data.nspData} />
      <LinkContainers links={linkBlocks} />;
    </>
  );
}
