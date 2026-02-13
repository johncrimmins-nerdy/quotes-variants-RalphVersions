import { LinkContainers } from '@nrdy-marketing-engine/internal-links';
import fetchLinkBlocks from '@nrdy-marketing-engine/internal-links/src/fetch-link-blocks';
import { headers } from 'next/headers';

export default async function AsyncLinkContainers() {
  const linkBlocks = await fetchLinkBlocks(headers().get('x-nme-path'));
  return <LinkContainers links={linkBlocks} />;
}
