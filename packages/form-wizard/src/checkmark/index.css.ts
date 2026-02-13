import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { style } from '@vanilla-extract/css';

export const icon = style({
  alignSelf: 'center',
  animation: 'fadeIn 0.2s',
  marginLeft: '0.313rem',
  marginRight: '-1.5625rem',
  selectors: {
    '&&': {
      // override MUI styles
      fill: tokens.ref.palette.green[0],
      height: '1.5625rem',
      width: '1.5625rem',
    },
  },
  visibility: 'hidden',
});

export const showIcon = style({ visibility: 'visible' });
