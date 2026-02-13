import { buildBreadcrumbsArray } from './breadcrumbs-helper';

describe('buildBreadcrumbsArray', () => {
  it('builds subject only, no intl breadcrumbs', () => {
    const tutorGallery = {
      subject_display_name: 'Calculus',
    };
    const subject = 'calculus';
    const currentPath = '/calculus-tutors';
    const breadCrumbsArray = buildBreadcrumbsArray(currentPath, tutorGallery, subject);
    expect(breadCrumbsArray).toEqual([{ label: 'Home', url: '/' }, { label: 'Calculus Tutors' }]);
  });
  it('builds subject breadcrumbs with intl', () => {
    const tutorGallery = {
      subject_display_name: 'Calculus',
    };
    const subject = 'calculus';
    const currentPath = '/ca/calculus-tutors';
    const breadCrumbsArray = buildBreadcrumbsArray(currentPath, tutorGallery, subject);
    expect(breadCrumbsArray).toEqual([{ label: 'Home', url: '/ca' }, { label: 'Calculus Tutors' }]);
  });

  it('builds intl light breadcrumbs', () => {
    const tutorGallery = {
      subject_display_name: 'Calculus',
    };
    const subject = 'calculus';
    const currentPath = '/cairo-egypt/calculus-tutors';
    const intlLightLocale = 'cairo-egypt';
    const plainTextCity = 'Cairo';
    const breadCrumbsArray = buildBreadcrumbsArray(
      currentPath,
      tutorGallery,
      subject,
      intlLightLocale,
      plainTextCity
    );
    expect(breadCrumbsArray).toEqual([
      { label: 'Home', url: '/' },
      { label: 'Calculus', url: '/calculus-tutors' },
      { label: 'Cairo Calculus Tutors' },
    ]);
  });

  it('returns empty array if no currentPath', () => {
    const tutorGallery = {
      subject_display_name: 'Calculus',
    };
    const subject = 'calculus';
    const currentPath = '';
    const breadCrumbsArray = buildBreadcrumbsArray(currentPath, tutorGallery, subject);
    expect(breadCrumbsArray).toEqual([]);
  });
});
