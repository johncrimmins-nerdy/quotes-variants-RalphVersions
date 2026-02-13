import equalThemeBackground from './equal-theme-background';

describe('equalThemeBackground', () => {
  it('returns true if two theme background colors are the same', () => {
    expect(equalThemeBackground({ backgroundColor: 'red' }, { backgroundColor: 'red' })).toBe(true);
    expect(equalThemeBackground({ backgroundColor: '#fff' }, { backgroundColor: '#fff' })).toBe(
      true
    );
    expect(equalThemeBackground({ backgroundColor: 'red' }, { backgroundColor: 'false' })).toBe(
      false
    );
  });

  it('treats white, #fff and blank as equal', () => {
    expect(equalThemeBackground({ backgroundColor: 'white' }, { backgroundColor: '#fff' })).toBe(
      true
    );
    expect(equalThemeBackground({ backgroundColor: 'white' }, { backgroundColor: null })).toBe(
      true
    );
    expect(equalThemeBackground({ backgroundColor: 'white' }, {})).toBe(true);
  });

  it('treats undefined as missing component and therefore not equal', () => {
    expect(equalThemeBackground({ backgroundColor: 'white' }, undefined)).toBe(false);
    expect(equalThemeBackground(undefined, { backgroundColor: 'white' })).toBe(false);
  });
});
