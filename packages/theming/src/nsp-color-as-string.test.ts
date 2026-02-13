import nspColorAsString from './nsp-color-as-string';

describe('nspColorAsString', () => {
  it('returns the hex value if object or value if string', () => {
    expect(nspColorAsString({ hex: '#aabbcc', red: 'aa', green: 'bb', blue: 'cc' })).toEqual(
      '#aabbcc'
    );
    expect(nspColorAsString('#ff00ff')).toEqual('#ff00ff');
  });
});
