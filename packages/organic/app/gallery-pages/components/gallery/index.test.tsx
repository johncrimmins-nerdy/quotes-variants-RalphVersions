import { render, screen } from '@testing-library/react';
import Gallery from '.';

const fullGalleryData = {
  canonical_state: '',
  city_name: null,
  city_display_name: null,
  state: null,
  name_with_state: null,
  subject_display_name: 'Math',
  limit_subject_list: null,
  meta_description:
    'Choose the best Math tutor for you from many highly-rated tutors available for personalized 1-on-1 Math tutoring. Achieve Math excellence.',
  page_title: 'Math Tutors Near Me: Top-Rated Math Tutoring',
  heading_text: 'Award-Winning Math Tutors Online or Near You',
  profile_word_count: 75,
  index_gallery: true,
  tutors: [
    {
      id: 878081252,
      image_url:
        'https://vt-vtwa-assets.vtstaging.com/vt-vtwa/uploads/tutor_images/878081252/display/display_vt_optimized.jpg',
      preferred_first_name: 'preferred_name_878081252',
      profile_statement:
        '...ut pretium orci. Quisque ac rhoncus ipsum. Morbi ipsum libero, semper quis ex sed, pulvinar fermentum est. Vestibulum condimentum finibus dui, vitae tincidunt odio sollicitudin et. Sed risus metus, consectetur a dignissim in, semper ut nulla. Nulla facilisi. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Nulla sem sapien, dictum ut diam consequat, condimentum fringilla erat. Morbi rutrum in leo quis consequat. Phasellus quis elementum enim, tincidunt malesuada leo. Integer velit...',
      certified_teacher: false,
      degrees: [Array],
      subjects: [Array],
      subjects_url_parts: [Array],
      subjects_length: 46,
      alt_text: 'Online Math tutor named preferred_name_878081252',
      visible_scores: [Array],
    },
  ],
  page_of_tutor_ids: [878081252],
  tutor_ids_total: 255,
  show_our_process_link: true,
  our_process_link: {
    link_text: 'Read About our  Math Tutoring Process',
    url: '/math-tutoring',
  },
  link_blocks: {
    related_subject_links: [],
    featured_city_subject_links: [],
  },
  school_name: null,
  locale_sub_menu: {
    links: [],
    title: 'Tutors by Location',
  },
};

describe('<Gallery />', () => {
  it('show gallery if data present', async () => {
    const currentPage = 1;
    const subject = 'math';
    const totalPages = 1;
    const url = `${subject}-tutors`;

    render(
      <Gallery
        currentPage={currentPage}
        totalPages={totalPages}
        tutorGallery={fullGalleryData}
        url={url}
      />
    );
    expect(screen.getAllByText('preferred_name_878081252').length).toEqual(1);
  });
  it('hide gallery if data missing', async () => {
    const currentPage = 1;
    const subject = 'math';
    const totalPages = 1;
    const url = `${subject}-tutors`;

    render(<Gallery currentPage={currentPage} totalPages={totalPages} url={url} />);
    expect(screen.queryByText('preferred_name_878081252')).not.toBeInTheDocument();
  });
});
