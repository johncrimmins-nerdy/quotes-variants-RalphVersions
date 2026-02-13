export const mockTutorGallery = {
  canonical_state: '',
  city_display_name: null,
  city_name: null,
  heading_text: 'Award-Winning Business Tutors Online or Near You',
  index_gallery: true,
  link_blocks: {
    featured_city_subject_links: [],
    related_subject_links: [{ url: '/business-tutors', text: 'Business Tutors' }],
  },
  locale_sub_menu: null,
  meta_description:
    'Choose the best Business tutor for you from many highly-rated tutors available for personalized 1-on-1 Business tutoring. Achieve Business excellence.',
  name_with_state: null,
  page_of_tutor_ids: [878141253, 878098169],
  page_title: 'Business Tutors Near Me: Top-Rated Business Tutoring',
  profile_word_count: 75,
  state: null,
  subject_display_name: 'Business',
  title: 'Business Tutors Near Me',
  tutor_ids_total: 399,
  tutors: [
    {
      alt_text: 'Online Business tutor named preferred_name_878141253',
      certified_teacher: false,
      degrees: ['University of Minnesota - Bachelors, Neuroscience'],
      id: 878141253,
      image_url: 'https://tutor_image_url_1.jpg',
      preferred_first_name: 'Preferred Name 1',
      profile_statement: 'Short bio or statement about the tutor...',
      subjects: ['Business', 'College Business', 'High School Business'],
      subjects_length: 42,
      subjects_url_parts: [
        { link_text: 'Business', path: '/business-tutors' },
        { link_text: 'College Business', path: '/college_business-tutors' },
        { link_text: 'High School Business', path: '/high_school_business-tutors' },
      ],
      visible_scores: [
        { test_name: 'ACT Composite', score: '34' },
        { test_name: 'ACT English', score: '36' },
        { test_name: 'ACT Math', score: '34' },
      ],
    },
  ],
};

export const mockCms = {
  nmePage: {
    body: [],
    indexable: false,
    slug: 'some-slug',
    abTests: undefined,
    seoMetadata: {
      description: 'Tutoring',
      title: 'Calculus Tutors',
    },
  },
  mceContent: {
    seoBody: 'Seo body data',
    seoFooter: 'Seo footer data',
    subjectBody: 'Subject body data',
    subjectFooter: 'Subject footer data',
  },
};

export const mockSubjectData = {
  display_name: 'math',
  publish_tutoring_page: true,
};

export const mockLocaleData = {
  country_code2: 'US',
  dash: 'denver-',
  display: 'Denver',
  id: 24,
  locale_name: 'denver',
  location_short_name: 'denver',
  location_state: 'co',
  name_with_state: 'Denver, CO',
  phone_number: '7203056032',
  ppc_phone_number: '7205137306',
  short_name: 'denver',
  should_index: true,
  show_state: true,
  state: 'co',
  state_data: {},
};

export const mockPageData = {
  cms: mockCms,
  linkList: {
    international_ls_tutoring_links: [
      {
        text: 'Cape Town Accounting Tutors',
        url: '/cape_town-south_africa/accounting-tutors',
      },
    ],
    international_ls_tutoring_title: '',
    lo_tutoring_links: [],
    lo_tutoring_title: '',
    ls_tutoring_links: [],
    ls_tutoring_title: '',
    related_tutoring_subject_links: [
      {
        label: 'Top Calculus Tutors',
        link: '/calculus-tutors',
      },
    ],
    related_tutoring_subject_title: 'Related Tutoring Subjects',
    subject_links: [
      {
        text: 'Calculus Tutors Near Me',
        url: '/calculus-tutors-near-me',
      },
    ],
    subject_title: '',
  },
  localeData: mockLocaleData,
  sessionReviews: [],
  subjectData: mockSubjectData,
  tutorGallery: mockTutorGallery,
};

export const mockLazyDynamicPageContentProps = {
  cms: mockCms,
  currentPage: 1,
  gridContainerProps: {} as any,
  hasLocaleSubMenu: false,
  linkList: mockPageData.linkList,
  phoneNumber: mockLocaleData.phone_number,
  sessionReviews: mockPageData.sessionReviews,
  subject: mockSubjectData.display_name,
  totalPages: 1,
  tutorGallery: mockTutorGallery,
};
