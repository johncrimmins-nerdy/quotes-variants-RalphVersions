import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { style } from '@vanilla-extract/css';

const link = style({
  color: tokens.ref.palette.secondary[0],
  textDecoration: 'none',

  ':hover': {
    textDecoration: 'underline',
  },
});

export { link };
