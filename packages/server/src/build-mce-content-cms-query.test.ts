import buildMceContentCmsQuery from './build-mce-content-cms-query';

describe('buildMceContentCmsQuery', () => {
  it('returns undefined if no slug', () => {
    expect(buildMceContentCmsQuery()).toBeUndefined();
  });

  it('returns a query if slug', () => {
    expect(buildMceContentCmsQuery('slug')).toEqual({ model: 'mce_content', slug: 'slug' });
  });
});
