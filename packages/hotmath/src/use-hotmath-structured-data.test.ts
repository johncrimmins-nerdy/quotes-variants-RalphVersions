import useHotmathStructuredData from './use-hotmath-structured-data';

describe('useHotmathStructuredData', () => {
  it('returns structured data for a Hotmath page', () => {
    const data = useHotmathStructuredData('test-slug', 'Test Title');
    expect(data).toEqual([
      {
        '@type': 'BreadcrumbList',
        name: 'Hotmath navigation',
        itemListElement: [
          {
            '@type': 'ListItem',
            name: 'Home',
            position: 1,
            item: 'https://www.example.com',
          },
          {
            '@type': 'ListItem',
            name: 'Hotmath',
            position: 2,
            item: 'https://www.example.com/hotmath',
          },
          {
            '@type': 'ListItem',
            name: 'Test Title',
            position: 3,
            item: 'https://www.example.com/hotmath/test-slug',
          },
        ],
      },
    ]);
  });
});
