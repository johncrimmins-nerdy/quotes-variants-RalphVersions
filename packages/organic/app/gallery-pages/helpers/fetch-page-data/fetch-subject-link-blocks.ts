import fetchLinkBlocks from '@nrdy-marketing-engine/internal-links/src/fetch-link-blocks';

interface Props {
  locale?: string;
  locale_id?: number;
  subject: string;
}

const fetchSubjectLinkBlocks = async ({ locale, locale_id, subject }: Props) => {
  let path = `/${subject}-tutors`;

  if (locale && locale_id) {
    const queryParams = `?subject=${subject}&locale_id=${locale_id}`;
    path = `/${locale}/${subject}-tutors${queryParams}`;
  } else if (locale) {
    path = `/${locale}/${subject}-tutors`;
  }

  return fetchLinkBlocks(path);
};

export default fetchSubjectLinkBlocks;
