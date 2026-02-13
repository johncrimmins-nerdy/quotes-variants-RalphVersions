import CurrentTheme from './current-theme';

describe('CurrentTheme', () => {
  describe('sameBackgroundAsPrevious', () => {
    it('returns true if theme background is same as prevTheme', () => {
      // false if two backgrounds are different
      let theme = new CurrentTheme({ backgroundColor: 'red' }, { backgroundColor: 'blue' });
      expect(theme.sameBackgroundAsPrevious).toBe(false);

      // true if two themes are the same
      theme = new CurrentTheme({ backgroundColor: 'red' }, { backgroundColor: 'red' });
      expect(theme.sameBackgroundAsPrevious).toBe(true);

      // true even if other colors are diff
      theme = new CurrentTheme(
        { backgroundColor: 'red', textColor: 'white' },
        { backgroundColor: 'red', textColor: 'black' }
      );
      expect(theme.sameBackgroundAsPrevious).toBe(true);

      // false if prevTheme is blank
      theme = new CurrentTheme({ backgroundColor: 'red' });
      expect(theme.sameBackgroundAsPrevious).toBe(false);
    });
  });

  describe('isDarkBackground', () => {
    it('returns true if the background is considered dark', () => {
      const darkTheme = new CurrentTheme({ backgroundColor: '#444' });
      expect(darkTheme.isDarkBackground).toBe(true);

      const lightTheme = new CurrentTheme({ backgroundColor: '#ddd' });
      expect(lightTheme.isDarkBackground).toBe(false);
    });
  });
});
