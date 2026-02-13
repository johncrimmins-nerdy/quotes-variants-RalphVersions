import { screens } from '@nrdy-marketing-engine/theming/src/screens';
import { globalStyle, style } from '@vanilla-extract/css';

const phoneComponent = style({
  '@media': {
    [`(min-width: ${screens.md})`]: {
      width: '300px',
    },
  },
  ':focus-within': {
    borderColor: 'var(--primary-color, #3D3D63)',
  },
  borderRadius: '0.125rem',
  borderWidth: '2px',
  borderColor: '#d1d5db', // TODO: Use the nova aurora color for inputs (there's none at the moment)
  outline: '2px solid transparent',
  outlineOffset: '2px',
  padding: '0.5rem',
});

const phoneInput = style({
  marginLeft: '0.5rem',
  outlineColor: 'transparent',
});

globalStyle('.hide-country-selector .react-international-phone-country-selector', {
  display: 'none',
});

export { phoneComponent, phoneInput };
