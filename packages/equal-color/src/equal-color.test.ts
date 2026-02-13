import equalColor from './equal-color';

describe('equalColor', () => {
  it('returns true if all colors are the same', () => {
    expect(equalColor('red', 'red')).toBe(true);
    expect(equalColor('#fff', 'white', 'transparent')).toBe(true);
    expect(equalColor('#000', 'black')).toBe(true);
    expect(equalColor('#000', 'black', 'transparent')).toBe(false);
    expect(equalColor('red', 'blue')).toBe(false);
    expect(equalColor('#fff', 'white', 'black')).toBe(false);
  });
});
