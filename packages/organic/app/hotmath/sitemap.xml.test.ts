import sitemap from './sitemap';

jest.mock('@nrdy-marketing-engine/organic/src/hotmath/fetch-all-pages', () =>
  jest.fn().mockResolvedValue({ allHotmathPages: [{ slug: 'path/to/page' }] })
);

describe('sitemap', () => {
  it('renders an array of links for nextjs sitemap', async () => {
    expect(await sitemap()).toEqual([
      { url: 'https://www.example.com/hotmath' },
      { url: 'https://www.example.com/hotmath/path/to/page' },
    ]);
  });
});
