import nmePageFetch from '@nrdy-marketing-engine/organic/app/nme-page-fetch';

const fetchRootPages = () =>
  nmePageFetch({ modelSlugTuple: [], queries: [{ allPages: true, model: 'hotmath_pages_root' }] });

export default fetchRootPages;
