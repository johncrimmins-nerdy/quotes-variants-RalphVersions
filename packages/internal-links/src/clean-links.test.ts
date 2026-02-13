import cleanLinks from './clean-links';

const testData = [
  {
    url: '/series_22_exam-courses_classes',
    text: 'Series 22 Courses & Classes',
  },
  {
    url: '/oat_physics-prep',
    text: 'OAT Physics Test Prep',
  },
];

const cleanData = [
  {
    link: '/series_22_exam-courses_classes',
    label: 'Series 22 Courses & Classes',
  },
  {
    link: '/oat_physics-prep',
    label: 'OAT Physics Test Prep',
  },
];

describe('cleanLinks', () => {
  it('converts all links to type InternalLink', () => {
    expect(cleanLinks(testData)).toEqual(cleanData);
    expect(cleanLinks(cleanData)).toEqual(cleanData);
  });
});
