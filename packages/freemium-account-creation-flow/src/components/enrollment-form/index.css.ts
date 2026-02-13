import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { style } from '@vanilla-extract/css';

export const error = style({
  color: tokens.ref.palette.red[50],
  marginBottom: '1rem',
});
