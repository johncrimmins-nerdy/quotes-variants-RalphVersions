export const mockCms = {
  mceContent: null,
  nmePage: {
    abTests: undefined,
    body: [
      {
        __typename: 'NmeLeadPanelRecord',
      },
      {
        __typename: 'PressBarRecord',
        id: 'HKsm3v1lQ1mXy4STRjtJlg',
        images: [
          {
            alt: 'Featured by FOX',
            url: 'https://llt.imgix.net/v1/1677513750-fox.svg',
          },
          {
            alt: 'Featured by NBC',
            url: 'https://llt.imgix.net/v1/1677513748-nbc.svg',
          },
        ],
        imagesHeading: 'FEATURED BY',
        textPairHeading: 'TUTORS FROM',
        textPairs: [
          {
            subtext: 'UNIVERSITY',
            textTitle: 'Yale',
          },
          {
            subtext: 'UNIVERSITY',
            textTitle: 'Princeton',
          },
        ],
      },
      {
        __typename: 'GridContainerRecord',
        columns: {
          desktop: '3',
          mobile: '1',
          tablet: '3',
        },
        footer: {
          blocks: [],
          links: [],
          value: {
            document: [Object],
            schema: 'dast',
          },
        },
        heading: {
          blocks: [],
          links: [],
          value: {
            document: [Object],
            schema: 'dast',
          },
        },
        id: 'ae8j74b4QT-0Ifq-fU2oPw',
        itemLayout: [],
        items: [
          {
            __typename: 'SpotIllustrationBlockRecord',
            heading: '',
            id: 'KpyTCTFYRYiulYuEcX52Pw',
            image: [Object],
            subtext:
              'Private tutoring, group lessons, and self-study options allow you to learn the way that suits you best.',
            variant: 'image-top',
          },
          {
            __typename: 'SpotIllustrationBlockRecord',
            heading: '',
            id: 'JpSc4RlYTRuf03fUvpjQMQ',
            image: [Object],
            subtext: 'Day, night and weekend appointment options to accommodate your schedule.',
            variant: 'image-top',
          },
          {
            __typename: 'SpotIllustrationBlockRecord',
            heading: '',
            id: 'Xuzoq6I3SJerx5hKobUHSw',
            image: [Object],
            subtext: 'Rigorous interviewing and vetting ensures you receive the best tutor.',
            variant: 'image-top',
          },
        ],
        sectionId: 'feature-bar',
        theme: {
          backgroundColor: {
            hex: '#EDEDF9',
          },
          linkColor: {
            hex: '#4A48C6',
          },
          primaryColor: {
            hex: '#3D3D63',
          },
          secondaryColor: {
            hex: '#4A48C6',
          },
          textColor: {
            hex: '#0D0C3C',
          },
        },
      },
      {
        __typename: 'TextContainerRecord',
        container: 'large',
        content: {
          blocks: [],
          links: [],
          value: {
            document: {
              children: [
                {
                  children: [
                    {
                      type: 'span',
                      value: 'Work with an exceptional tutor',
                    },
                  ],
                  level: 2,
                  type: 'heading',
                },
                {
                  children: [
                    {
                      type: 'span',
                      value:
                        'Receive personally tailored lessons from highly qualified tutors in a one-on-one setting. We facilitate tutoring with highly credentialed tutors and flexible scheduling anywhere you are.',
                    },
                  ],
                  type: 'paragraph',
                },
                {
                  children: [
                    {
                      type: 'span',
                      value:
                        'We require advanced qualifications from tutors in addition to a background check. Only a tiny fraction of applicants ultimately make it through our comprehensive interview process.',
                    },
                  ],
                  type: 'paragraph',
                },
                {
                  children: [
                    {
                      type: 'span',
                      value: 'Get results',
                    },
                  ],
                  level: 2,
                  type: 'heading',
                },
                {
                  children: [
                    {
                      type: 'span',
                      value:
                        'Benefit from award-winning test-prep and academic tutoring anywhere you are; tutors have proven track records of producing results, and students see increased grades, scores, and self-confidence. Tutors provide instruction with a level of clarity and guidance that enables students to achieve their goals.',
                    },
                  ],
                  type: 'paragraph',
                },
                {
                  children: [
                    {
                      type: 'span',
                      value:
                        'Students have attended: MIT, Stanford, UChicago, UPenn, Notre Dame, Amherst, UC Berkeley, Northwestern, Rice, Columbia, WashU, Emory, Brown, Johns Hopkins, Vanderbilt, and other top universities.',
                    },
                  ],
                  type: 'paragraph',
                },
              ],
              type: 'root',
            },
            schema: 'dast',
          },
        },
        id: 'X8HJCrctTVq8bOJ4RLaf5w',
        sectionId: 'read-more',
        theme: null,
      },
    ],
    indexable: false,
    seoMetadata: {
      description: 'Tutoring',
      title: 'Calculus Tutors',
    },
    slug: 'some-slug',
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
  localeData: mockLocaleData,
  ppcPageNmeData: mockCms,
  subjectData: mockSubjectData,
};
