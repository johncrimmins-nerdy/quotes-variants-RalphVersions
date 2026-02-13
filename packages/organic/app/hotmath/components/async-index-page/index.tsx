import HelpPagesIndex from '@nrdy-marketing-engine/hotmath/src/help-pages-index';
import fetchRootPages from '@nrdy-marketing-engine/organic/src/hotmath/fetch-root-pages';

export default async function AsyncIndexPage() {
  const helpPages = (await fetchRootPages()).allHotmathPages.map((page) => ({
    slug: page.slug,
    title: page.seoMetadata?.title,
  }));

  return <HelpPagesIndex helpPages={helpPages} />;
}
