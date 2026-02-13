import { LinkBlockLink } from '@nrdy-marketing-engine/internal-links';

interface TutorGalleryTutor {
  alt_text: string;
  certified_teacher: boolean;
  degrees: string[];
  id: number;
  image_url: string;
  preferred_first_name: string;
  profile_statement: string;
  subjects: string[];
  subjects_length: number;
  subjects_url_parts: {
    link_text: string;
    path: string;
  }[];
  visible_scores: {
    score: string;
    test_name: string;
  }[];
}

interface LocaleSubMenuLink {
  display: string;
  path: string;
}

type TutorGalleryResult = {
  canonical_state: string;
  city_display_name: string;
  city_name: string;
  heading_text: string;
  index_gallery: boolean;
  link_blocks: {
    featured_city_subject_links?: LinkBlockLink[];
    related_subject_links?: LinkBlockLink[];
  };
  locale_sub_menu: {
    links: LocaleSubMenuLink[];
  };
  meta_description: string;
  name_with_state: string;
  page_of_tutor_ids: number[];
  page_title: string;
  profile_word_count: number;
  state: string;
  subject_display_name: string;
  title: string;
  tutor_ids_total: number;
  tutors: TutorGalleryTutor[];
} | null;

export type { TutorGalleryResult };
