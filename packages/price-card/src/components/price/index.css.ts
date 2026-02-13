import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { style } from '@vanilla-extract/css';

export const container = style({
  color: tokens.sys.color.text.primary,
  marginTop: 'auto',
});

export const recurrenceContainer = style({
  alignItems: 'end',
  display: 'flex',
});

export const offContainer = style({
  display: 'flex',
  marginTop: 4,
});

export const off = style({
  color: 'var(--error-color)',
  fontSize: 15,
  selectors: {
    'h3&': {
      fontSize: 15,
    },
  },
});

export const strike = style({
  textDecoration: 'line-through',
});
