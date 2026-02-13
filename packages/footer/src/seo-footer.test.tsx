import '@testing-library/jest-dom';
import { fireEvent, render } from '@testing-library/react';
import { usePathname } from 'next/navigation';
import { createRef } from 'react';
import { useInView } from 'react-intersection-observer';
import LazySeoFooter from './lazy-seo-footer';
import SeoFooter from './seo-footer';

jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
}));

const mockUsePathname = usePathname as jest.MockedFunction<typeof usePathname>;

jest.mock('next/headers', () => ({ headers: jest.fn(() => new Headers()) }));
jest.mock('./simple-footer', () => 'vt-simple-footer');

jest.mock('@nrdy-marketing-engine/use-media-query', () => ({
  useMediaQuery: jest.fn().mockReturnValue([true, jest.fn()]),
}));

jest.mock('react-intersection-observer', () => ({
  useInView: jest.fn(() => ({ ref: () => createRef() })),
}));

jest.mock('../../organic/app/helpers/user-context-fetch', () => {
  return jest.fn().mockReturnValue({
    isLoggedIn: false,
  });
});

describe('SeoFooter Component', () => {
  it('should render with simple footer', () => {
    const { container } = render(<SeoFooter />);

    expect(container.querySelectorAll('vt-simple-footer').length).toEqual(1);
  });

  it('can render a lazy footer', () => {
    (useInView as jest.MockedFunction<typeof useInView>).mockImplementationOnce(({ onChange }) => {
      onChange(true, { target: null } as any);
      return { ref: () => createRef() } as any;
    });

    const { container } = render(<LazySeoFooter />);
    expect(container.querySelectorAll('vt-simple-footer').length).toEqual(1);
  });

  it('can open and close the mobile menu', () => {
    const { getByText } = render(<SeoFooter />);

    const mobileMenuButton = getByText('Top Subjects').parentElement;
    const mobileMenu = mobileMenuButton.nextElementSibling;
    expect(mobileMenu.className).toContain('hidden');

    fireEvent.click(mobileMenuButton);
    expect(mobileMenu.className).not.toContain('hidden');

    fireEvent.click(mobileMenuButton);
    expect(mobileMenu.className).toContain('hidden');
  });

  it('renders all the expected footer link headers', () => {
    const { getByText } = render(<SeoFooter />);

    expect(getByText('Varsity Tutors')).toBeInTheDocument();
    expect(getByText('Our Company')).toBeInTheDocument();
    expect(getByText('Free Resources')).toBeInTheDocument();
    expect(getByText('Top Subjects')).toBeInTheDocument();
    expect(getByText('Top Locations')).toBeInTheDocument();
    expect(getByText('Tutoring By Grade Level')).toBeInTheDocument();
  });

  it('should not render footer link headers', () => {
    const { queryByText } = render(<SeoFooter userLoggedIn={true} />);

    expect(queryByText('Varsity Tutors')).not.toBeInTheDocument();
    expect(queryByText('Our Company')).not.toBeInTheDocument();
    expect(queryByText('Free Resources')).not.toBeInTheDocument();
    expect(queryByText('Top Subjects')).not.toBeInTheDocument();
    expect(queryByText('Top Locations')).not.toBeInTheDocument();
    expect(queryByText('Tutoring By Grade Level')).not.toBeInTheDocument();
  });

  it('selects the US locale when no locale in path', () => {
    mockUsePathname.mockReturnValueOnce('/calculus-tutors');
    const { container } = render(<SeoFooter />);

    expect(container.innerHTML).toContain('currentlocale=""');
  });

  it('selects the CA locale when /ca in path', () => {
    mockUsePathname.mockReturnValueOnce('/ca/calculus-tutors');
    const { container } = render(<SeoFooter />);

    expect(container.innerHTML).toContain('currentlocale="/ca"');
  });

  it('selects the GB locale when /gb in path', () => {
    mockUsePathname.mockReturnValueOnce('/gb/calculus-tutors');
    const { container } = render(<SeoFooter />);

    expect(container.innerHTML).toContain('currentlocale="/gb"');
  });

  it('renders all the expected footer links', () => {
    const links = {
      varsity_tutors: [
        ['Online Tutoring', '/online-tutoring'],
        ['Mobile Tutoring App', '/mobile-tutoring'],
        ['Instant Tutoring', '/instant-tutoring'],
        ['Reviews and Testimonials', '/reviews'],
        ['How We Operate', '/how-we-operate'],
        ['Honor Code', '/honor_code'],
      ],
      our_company: [
        ['Our Team', '/aboutus'],
        ['Corporate Solutions', '/partnerships'],
        ['Tutoring Jobs', '/tutoring-jobs'],
        ['Careers', '/careers'],
      ],
      free_resources: [
        ['Tests, Problems & Flashcards', '/practice-tests'],
        ['Classroom Assessment Tools', '/classroom-assessment'],
        ['Mobile Applications', '/apps'],
        ['College Scholarship', '/college-scholarship'],
        ['Admissions Blog', '/blog'],
        ['Test Prep Books', '/books'],
        ['Web English Teacher', '/englishteacher'],
        ['Early America', '/earlyamerica'],
        ['Hotmath', '/hotmath'],
        ['Aplusmath', '/aplusmath'],
      ],
      subjects: [
        ['ACT Tutors', '/act-tutors'],
        ['Algebra Tutors', '/algebra-tutors'],
        ['AP Tutors', '/ap-tutors'],
        ['Biology Tutors', '/biology-tutors'],
        ['Calculus Tutors', '/calculus-tutors'],
        ['Chemistry Tutors', '/chemistry-tutors'],
        ['Coding Tutors', '/coding-tutors'],
        ['College Application Essays Tutors', '/college_application_essays-tutors'],
        ['Computer Science Tutors', '/computer_science-tutors'],
        ['Elementary Tutors', '/elementary-tutors'],
        ['French Tutors', '/french-tutors'],
        ['Geometry Tutors', '/geometry-tutors'],
        ['German Tutors', '/german-tutors'],
        ['GMAT Tutors', '/gmat-tutors'],
        ['Grammar Tutors', '/grammar_and_mechanics-tutors'],
        ['GRE Tutors', '/gre-tutors'],
        ['ISEE Tutors', '/isee-tutors'],
        ['LSAT Tutors', '/lsat-tutors'],
        ['MCAT Tutors', '/mcat-tutors'],
        ['Math Tutors', '/math-tutors'],
        ['NCLEX Tutors', '/nclex-tutors'],
        ['Nursing Tutors', '/nursing-tutors'],
        ['Organic Chemistry Tutors', '/organic_chemistry-tutors'],
        ['Physics Tutors', '/physics-tutors'],
        ['Pre-Calculus Tutors', '/pre_calculus-tutors'],
        ['PSAT Tutors', '/psat-tutors'],
        ['Python Tutors', '/python-tutors'],
        ['Real Estate License Tutors', '/real_estate_license-tutors'],
        ['Reading Tutors', '/reading-tutors'],
        ['SAT Math Tutors', '/sat_math-tutors'],
        ['SAT Tutors', '/sat-tutors'],
        ['Spanish Tutors', '/spanish-tutors'],
        ['SSAT Tutors', '/ssat-tutors'],
        ['Statistics Tutors', '/statistics-tutors'],
        ['Test Prep Tutors', '/test_prep-tutors'],
        ['Writing Tutors', '/writing-tutors'],
      ],
      locations: [
        ['Atlanta Tutoring', '/tutoring-atlanta'],
        ['Boston Tutoring', '/tutoring-boston'],
        ['Brooklyn Tutoring', '/tutoring-brooklyn'],
        ['Chicago Tutoring', '/tutoring-chicago'],
        ['Chicago Math Tutors', '/math-tutors-chicago'],
        ['Dallas Tutoring', '/tutoring-dallas_fort_worth'],
        ['Denver Tutoring', '/tutoring-denver'],
        ['Houston Tutoring', '/tutoring-houston'],
        ['Kansas City Tutoring', '/tutoring-kansas_city'],
        ['Los Angeles Tutoring', '/tutoring-los_angeles'],
        ['Los Angeles Math Tutors', '/math-tutors-los_angeles'],
        ['Miami Tutoring', '/tutoring-miami'],
        ['Montreal Tutoring', '/ca/tutoring-montreal'],
        ['New York City Tutoring', '/tutoring-new_york_city'],
        ['New York City Math Tutors', '/math-tutors-new_york_city'],
        ['Philadelphia Tutoring', '/tutoring-philadelphia'],
        ['Phoenix Tutoring', '/tutoring-phoenix'],
        ['San Diego Tutoring', '/tutoring-san_diego'],
        ['San Francisco Tutoring', '/tutoring-san_francisco'],
        ['Seattle Tutoring', '/tutoring-seattle'],
        ['St. Louis Tutoring', '/tutoring-st_louis'],
        ['Toronto Tutoring', '/ca/tutoring-toronto'],
        ['Vancouver Tutoring', '/ca/tutoring-vancouver'],
        ['Washington DC Tutoring', '/tutoring-washington_dc'],
      ],
      gradeLevel: [
        ['Kindergarten Tutoring', '/kindergarten_readiness-tutors'],
        ['1st Grade Tutoring', '/1st_grade-tutors'],
        ['2nd Grade Tutoring', '/2nd_grade-tutors'],
        ['3rd Grade Tutoring', '/3rd_grade-tutors'],
        ['4th Grade Tutoring', '/4th_grade-tutors'],
        ['5th Grade Tutoring', '/5th_grade-tutors'],
        ['6th Grade Tutoring', '/6th_grade-tutors'],
        ['7th Grade Tutoring', '/7th_grade-tutors'],
        ['8th Grade Tutoring', '/8th_grade-tutors'],
        ['High School Tutoring', '/high_school-tutors'],
        ['College Tutoring', '/college-tutors'],
      ],
    };
    const { getByText } = render(<SeoFooter />);

    Object.keys(links).forEach((key) => {
      links[key].forEach((link) => {
        const [text, href] = link;

        expect(getByText(text)).toBeInTheDocument();
        expect(getByText(text).getAttribute('href')).toEqual(href);
      });
    });
  });
});
