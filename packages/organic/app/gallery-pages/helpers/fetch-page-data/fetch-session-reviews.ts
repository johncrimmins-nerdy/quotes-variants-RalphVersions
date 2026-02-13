import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';

export type SessionReviewData = {
  session_review: string;
  star_rating: number;
  tutor_first_name: string;
  tutor_image_url: string;
};

async function fetchSessionReviews(subject: string): Promise<SessionReviewData[]> {
  const response = await apiFetch<{ data: SessionReviewData[] }>(
    `/vtwa/v1/session_reviews_directory/lookup?page_key=subject_page::${subject}&stub_set_name=Subject+page`
  ).catch(() => ({ data: [] }));
  return response.data;
}

export default fetchSessionReviews;
