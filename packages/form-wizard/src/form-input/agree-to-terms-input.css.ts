import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { style } from '@vanilla-extract/css';

const termsOfUseLink = style({
  color: tokens.ref.palette.secondary[0],
  cursor: 'pointer',
  paddingLeft: '0.25rem',
  textDecoration: 'underline',
});

export { termsOfUseLink };
