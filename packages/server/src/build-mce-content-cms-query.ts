import type { CmsQuery } from '@nrdy-marketing-engine/nsp/src/fetch-nsp-data';

/**
 * Builds a vt-cms-proxy query for fetching MCE Content.
 */
const buildMceContentCmsQuery = (slug?: string): CmsQuery =>
  slug ? { model: 'mce_content', slug } : undefined;

export default buildMceContentCmsQuery;
