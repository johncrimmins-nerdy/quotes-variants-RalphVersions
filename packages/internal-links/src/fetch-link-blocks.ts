import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import { LinkBlockList } from '../@types/schema';

const buildLinkblocksApiUrl = (pagePath: string) => {
  const basePath = encodeURIComponent(
    process.env.NEXT_PUBLIC_VT_WWW_ENDPOINT + pagePath.split('?')[0]
  );

  const queryParams = pagePath.split('?')[1];

  return `/vtwa/v1/link_blocks_directory/lookup?full_path=${basePath}${
    queryParams ? '&' + queryParams : ''
  }`;
};

const fetchLinkBlocks = async (pagePath: string): Promise<LinkBlockList> =>
  apiFetch<{ data: LinkBlockList }>(buildLinkblocksApiUrl(pagePath))
    .then((json) => json.data)
    .catch((err) => {
      console.error(err);
      return {
        international_ls_tutoring_links: [],
        international_ls_tutoring_title: null,
        lo_tutoring_links: [],
        lo_tutoring_title: null,
        ls_tutoring_links: [],
        ls_tutoring_title: null,
        subject_links: [],
        subject_title: null,
      };
    });

export default fetchLinkBlocks;
