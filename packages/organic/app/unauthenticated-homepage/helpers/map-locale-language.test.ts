import mapLocaleLanguage from './map-locale-language';

describe('mapLocaleLanguage', () => {
  it('maps "ca" to "en_CA"', () => {
    expect(mapLocaleLanguage('ca')).toBe('en_CA');
  });

  it('maps "ca/fr" to "fr_CA"', () => {
    expect(mapLocaleLanguage('ca/fr')).toBe('fr_CA');
  });

  it('maps "gb" to "en_GB"', () => {
    expect(mapLocaleLanguage('gb')).toBe('en_GB');
  });

  it('returns an empty string for an unrecognized locale', () => {
    expect(mapLocaleLanguage('uy')).toBe('');
  });
});
