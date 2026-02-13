import { style } from '@vanilla-extract/css';

const bottomTextBox = style({
  lineHeight: '1.625rem',
  marginBottom: '1.5rem',
  marginTop: '1.5rem',
});

const centered = style({
  textAlign: 'center',
});

const styledPhoneIcon = style({
  selectors: {
    '&&': {
      // override MUI styles
      fontSize: '3rem',
    },
  },
});

export { bottomTextBox, centered, styledPhoneIcon };
