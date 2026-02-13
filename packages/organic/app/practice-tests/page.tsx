import AppsBar from '@nrdy-marketing-engine/apps-bar/src/apps-bar';
import fetchLinkBlocks from '@nrdy-marketing-engine/internal-links/src/fetch-link-blocks';
import LinkContainers from '@nrdy-marketing-engine/internal-links/src/link-containers';
import { headers } from 'next/headers';
import BasePage from '../nsp/page';

export { default as generateMetadata } from '@nrdy-marketing-engine/head/src/generate-nsp-meta-data';

/**
 * Practice Test pages, e.g. act-practice-tests
 */
export default async function Page() {
  const linkBlocks = await fetchLinkBlocks(headers().get('x-nme-path'));

  return (
    <>
      {/* @ts-ignore-next-line: Async Server Component */}
      <BasePage />
      <LinkContainers className="my-8" links={linkBlocks} />
      <AppsBar />
    </>
  );
}
