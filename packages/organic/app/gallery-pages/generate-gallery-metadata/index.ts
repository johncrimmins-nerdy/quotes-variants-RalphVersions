import generateNspMetadata from '@nrdy-marketing-engine/head/src/generate-nsp-meta-data';
import Interpolation from '@nrdy-marketing-engine/interpolation/src/interpolation';
import { Metadata } from 'next';
import { headers } from 'next/headers';
import fetchLocale from '../helpers/fetch-page-data/fetch-locale';
import fetchSubject from '../helpers/fetch-page-data/fetch-subject';

/**
 * Invokes generateNspMetadata and interpolates the title and description
 * using the current subject and locale from the path. See the middleware router
 * for how the subject and locale headers are set.
 */
async function generateGalleryMetadata(): Promise<Metadata> {
  const subjectName = headers().get('x-nme-route-subject');
  const meta = await generateNspMetadata();
  const subject = await fetchSubject(subjectName);
  const locale = await fetchLocale();

  const interpolation = new Interpolation({ locale, subject });
  const title = interpolation.parse(meta.title.toString());
  const description = interpolation.parse(meta.description);

  return {
    ...meta,
    description,
    openGraph: {
      ...meta.openGraph,
      title,
    },
    title,
  };
}

export default generateGalleryMetadata;
