import themeStyles from './theme-styles';

describe('themeStyles', () => {
  it('translates a theme into CSS props', () => {
    expect(
      themeStyles({
        backgroundColor: 'white',
        primaryColor: 'red',
        secondaryColor: 'blue',
        textColor: 'black',
      })
    ).toEqual({
      '--background-color': 'white',
      '--primary-color': 'red',
      '--primary-contrast-color': '#ffffff',
      '--secondary-color': 'blue',
      '--secondary-contrast-color': '#ffffff',
      '--text-color': 'black',
    });
  });

  it('understands objects with hex props', () => {
    expect(
      themeStyles({
        backgroundColor: { hex: '#fff' },
        primaryColor: { hex: '#f00' },
        secondaryColor: { hex: '#eee' },
        textColor: { hex: '#000' },
      })
    ).toEqual({
      '--background-color': '#fff',
      '--primary-color': '#f00',
      '--primary-contrast-color': '#ffffff',
      '--secondary-color': '#eee',
      '--secondary-contrast-color': '#000000',
      '--text-color': '#000',
    });
  });

  it('ignores missing params', () => {
    expect(
      themeStyles({
        backgroundColor: { hex: '#fff' },
      })
    ).toEqual({
      '--background-color': '#fff',
    });

    expect(themeStyles({})).toEqual({});
    expect(themeStyles(null)).toEqual({});
  });
});
