import { ParsedUrlQuery } from 'querystring';

interface BuildPageCmsQueryParams {
  locale?: string;
  model: string;
  params?: ParsedUrlQuery;
  slug: string;
}

interface PageCmsQuery {
  locale: string;
  model: string;
  process: ({ fn: string; params: ParsedUrlQuery } | { fn: string; params?: undefined })[];
  slug: string;
}

const buildPageCmsQuery = ({
  model,
  slug,
  params = {},
  locale,
}: BuildPageCmsQueryParams): PageCmsQuery | undefined => {
  if (!slug) return undefined;
  const process: PageCmsQuery['process'] = [{ fn: 'conditions', params }, { fn: 'first' }];
  return { ...(locale && { locale }), model, slug, process };
};

export default buildPageCmsQuery;
