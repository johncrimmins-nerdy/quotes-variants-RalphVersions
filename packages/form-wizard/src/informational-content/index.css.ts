import { screens } from '@nrdy-marketing-engine/theming/src/screens';
import { globalStyle, style } from '@vanilla-extract/css';

const sharedLayout = style({
  lineHeight: '1.25rem',
  marginTop: '0',
  paddingTop: '0.625rem',
  textAlign: 'left',
  width: '55%',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      marginTop: 'auto',
      minWidth: '40%',
      paddingBottom: '2rem',
      position: 'absolute',
      right: 0,
      width: '340px',
    },
  },
});

const defaultLayout = style({
  '@media': {
    [`(min-width: ${screens.md})`]: {
      paddingTop: '2rem',
      top: 'calc(220px + 3rem)',
    },
    [`(min-width: ${screens.xl})`]: {
      top: 'calc(220px + 4.5rem)',
    },
  },
});

const imageLayout = style({
  bottom: '2rem',
  marginBottom: '2rem',
  width: '100%',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      top: '30%',
    },
  },
});

const mainContent = style({
  marginBottom: '0.5rem',
});

globalStyle(`${mainContent} > p`, {
  fontSize: '0.875rem',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      fontSize: '1rem',
    },
  },
});

globalStyle(
  `${mainContent} > ul > li,
${mainContent} > ol > li `,
  {
    display: 'flex',
    alignItems: 'baseline',
    marginTop: '-30px',
    marginBottom: '-30px',

    '@media': {
      [`(min-width: ${screens.md})`]: {
        alignItems: 'center',
      },
    },
  }
);

const headingText = style({
  fontWeight: '500',
  marginBottom: '0.375rem',
  fontSize: '0.875rem',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      fontSize: '1rem',
    },
  },
});

const smallText = style({
  fontSize: '0.625rem',
  '@media': {
    [`(min-width: ${screens.md})`]: {
      fontSize: '0.875rem',
    },
  },
});

export { defaultLayout, headingText, imageLayout, mainContent, sharedLayout, smallText };
