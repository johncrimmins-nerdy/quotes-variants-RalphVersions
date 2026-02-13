import fetchNspData from '@nrdy-marketing-engine/nsp/src/fetch-nsp-data';

const fetchAllPages = () => fetchNspData({ allPages: true, model: 'hotmath_pages' });
export default fetchAllPages;
