import { HotmathPage } from '@nrdy-marketing-engine/hotmath/@types/hotmath-page';
import fetchAllPages from '@nrdy-marketing-engine/organic/src/hotmath/fetch-all-pages';
import { MetadataRoute } from 'next';

const toLoc = (slug = '') =>
  `${process.env.NEXT_PUBLIC_VT_WWW_ENDPOINT}/hotmath${slug && '/' + slug}`;

export default async function SiteMap(): Promise<MetadataRoute.Sitemap> {
  const pages = (await fetchAllPages()).allHotmathPages;
  return [{ url: toLoc() }, ...pages.map((page: HotmathPage) => ({ url: toLoc(page.slug) }))];
}
