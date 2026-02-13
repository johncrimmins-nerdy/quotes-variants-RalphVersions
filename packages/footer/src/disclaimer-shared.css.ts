import { style } from '@vanilla-extract/css';

const disclaimer = style({
  overflow: 'hidden',
  transition: 'max-height 0.2s ease-out',
});

const disclaimerVisible = style({
  marginTop: '1rem',
});

export { disclaimer, disclaimerVisible };
