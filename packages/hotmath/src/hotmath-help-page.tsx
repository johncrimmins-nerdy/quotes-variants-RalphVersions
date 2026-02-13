import type { NspComponentProps } from '@nrdy-marketing-engine/nsp-component';
import type { CmsResult } from '@nrdy-marketing-engine/nsp/src/fetch-nsp-data';
import type { Metadata } from 'next';
import type { ComponentProps } from 'react';

import HtmlContainer from '@nrdy-marketing-engine/html-container/src/html-container';
import NspProvider from '@nrdy-marketing-engine/nsp/src/nsp-provider';
import { StructuredData } from '@nrdy-marketing-engine/structured-data';
import './hotmath.css';
import Mathjax from './mathjax';
import useHotmathHelpPage from './use-hotmath-help-page';
import useHotmathStructuredData from './use-hotmath-structured-data';

interface HotmathHelpPageProps {
  nspData: CmsResult;
}

const getIcon = (name: string) => {
  const assetsHost = process.env.NEXT_PUBLIC_ASSETS_DOMAIN?.match(/^(https?:\/\/[^/]+)/)?.[1] ?? '';
  return `${assetsHost}/vt-ecom/images/basics/favicons/varsity-tutors/${name}`;
};

export function generateHotmathMetadata(
  { hotmathPage }: CmsResult,
  verifiedSpanishSlug: String = ''
): Metadata {
  // TODO: use generateNspMetadata to avoid duplicate code, but for this we should move nmePageFetch out of organic
  const { slug = '' } = hotmathPage || {};

  const languages = verifiedSpanishSlug
    ? {
        es: `/hotmath/${verifiedSpanishSlug}`,
        'x-default': `/hotmath/${slug.replace(/hotmath_help\/(spanish\/)?/, 'hotmath_help/')}`,
      }
    : {};

  return {
    alternates: {
      canonical: `/hotmath/${slug}`,
      languages: languages,
    },
    description:
      hotmathPage?.seoMetadata?.description ||
      'Varsity Tutors connects you to top tutors through its award-winning live learning platform for private in-home or online tutoring in your area.',
    icons: {
      apple: getIcon('apple-touch-icon.png'),
      icon: [getIcon('favicon.ico'), getIcon('favicon.png')],
    },
    other: {
      lang: slug.includes('spanish/') ? 'es' : 'en',
      google: 'notranslate',
    },
    robots: hotmathPage?.indexable ? 'index, follow' : 'noindex, nofollow',
    title: hotmathPage?.seoMetadata?.title || 'Not found',
  };
}

const isHtmlContainer = (props: NspComponentProps): props is ComponentProps<typeof HtmlContainer> =>
  props.__typename === 'HtmlContainerRecord';

const hasMath = (body: ComponentProps<typeof HtmlContainer>[]) =>
  body.some((component) => component.content?.includes('<math'));

/**
 * Renders a Hotmath Help page (/hotmath/hotmath_help/*) with the data retrieved from NSP.
 */
export default function HotmathHelpPage({ nspData }: HotmathHelpPageProps) {
  const { hotmathPage } = nspData;
  const { body, seoMetadata } = useHotmathHelpPage(hotmathPage);
  const structuredData = useHotmathStructuredData(hotmathPage.slug, seoMetadata.title);

  const components = body
    .map((props) => (isHtmlContainer(props) ? props : null))
    .filter((props) => props);

  const mathjax = hasMath(components);

  return (
    <NspProvider value={nspData}>
      <StructuredData data={structuredData} />
      {components.map((props, index) => (
        <div className="py-8 md:py-12 xl:py-18" data-container-key={index} id={props.sectionId}>
          <HtmlContainer {...props} />
        </div>
      ))}
      {mathjax && <Mathjax />}
    </NspProvider>
  );
}
