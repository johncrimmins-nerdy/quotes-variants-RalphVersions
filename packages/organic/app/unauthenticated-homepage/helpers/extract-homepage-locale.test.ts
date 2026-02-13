import extractHomepageLocale from './extract-homepage-locale';

describe('extractHomepageLocale', () => {
  it('should extract "ca" from "/ca"', () => {
    expect(extractHomepageLocale('/ca')).toBe('ca');
  });

  it('should extract "ca/fr" from "/ca/fr"', () => {
    expect(extractHomepageLocale('/ca/fr')).toBe('ca/fr');
  });

  it('should extract "gb" from "/gb"', () => {
    expect(extractHomepageLocale('/gb')).toBe('gb');
  });

  it('should extract "ca" from "/ca/"', () => {
    expect(extractHomepageLocale('/ca/')).toBe('ca');
  });

  it('should extract "gb" from "/homepage/gb/"', () => {
    expect(extractHomepageLocale('/homepage/gb/')).toBe('gb');
  });
});
