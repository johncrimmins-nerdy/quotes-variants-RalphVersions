import nmePageFetch from '@nrdy-marketing-engine/organic/app/nme-page-fetch';
import buildMceContentCmsQuery from '@nrdy-marketing-engine/server/src/build-mce-content-cms-query';

interface Props {
  locale?: string;
  searchParams?: { [key: string]: string | string[] };
  slug: string;
  subject: string;
}

const fetchNspGalleryPage = async ({ locale, subject }: Props) => {
  let mceSlug = `${subject}-tutors`;
  if (locale) mceSlug = `${locale}/${mceSlug}`;
  return nmePageFetch({ queries: [buildMceContentCmsQuery(mceSlug)] }).catch(() => ({}));
};

export default fetchNspGalleryPage;
