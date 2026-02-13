import { screens } from '@nrdy-marketing-engine/theming/src/screens';
import { style } from '@vanilla-extract/css';

const coverImage = style({
  borderRadius: '0.5rem',
  boxShadow: '0 0 0 1px rgba(0, 0, 0, 0.05), 0 2px 4px 0 rgba(0, 0, 0, 0.1)',
  height: 'auto',
  margin: '0 auto 1.5rem',
  transform: 'rotate(6deg)',
  width: '200px',
});

const collateral = style({
  height: 'fit-content',
  margin: '0 auto',
  right: 0,
  textAlign: 'center',
  top: 0,
  width: '300px',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      position: 'absolute',
      transform: 'translateY(-50%)',
    },
  },
});

const wrapper = style({
  left: 0,
  marginTop: '2.5rem',
  top: '50%',
  width: '100%',
  zIndex: 10,

  '@media': {
    [`(min-width: ${screens.md})`]: {
      marginTop: 0,
      position: 'absolute',
    },
  },
});

export { collateral, coverImage, wrapper };
