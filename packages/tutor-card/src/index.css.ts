import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { screens } from '@nrdy-marketing-engine/theming/src/screens';
import { globalStyle, style } from '@vanilla-extract/css';

const avatarButton = style({
  height: '4.5rem',
  padding: '0',
  textDecoration: 'none',
  width: '4.5rem',

  ':after': {
    content: 'none',
  },
});

const buttonBox = style({
  display: 'flex',
  justifyContent: 'center',
  padding: '1.5rem',
  width: '100%',
});

const divider = style({
  backgroundColor: tokens.ref.palette.neutral[0],
  height: '1px',
  width: '100%',
});

const insideBiographyBox = style({
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: '4',
  display: '-webkit-box',
  overflow: 'hidden',
  textOverflow: 'hidden',
});

const middleBox = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  padding: '1.5rem',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      flexDirection: 'row',
      gap: '2rem',
    },
  },
});

globalStyle(`${middleBox} a`, {
  color: tokens.ref.palette.secondary[0],
});

const middleBoxColumn = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      ':first-child': {
        flex: '1 0 60%',
      },
    },
  },
});

const middleBoxHeaders = style({
  fontSize: '1rem',
  fontWeight: '700',
});

const styledAvatar = style({
  height: '4.5rem',
  maxHeight: '4.5rem',
  maxWidth: '4.5rem',
  outline: '2px rgba(77, 109, 209, 1)',
  outlineOffset: '2px',
  outlineStyle: 'solid',
  width: '4.5rem',
});

const styledLinkUnderlined = style({
  textDecoration: 'underline',
});

const topBox = style({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  padding: '1.5rem',
  width: '100%',
  '@media': {
    [`(min-width: ${screens.md})`]: {
      flexDirection: 'row',
    },
  },
});

const tutorBox = style({
  display: 'flex',
  flexDirection: 'column',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      flexDirection: 'row',
    },
  },
});

const tutorInfoBox = style({
  '@media': {
    [`(max-width: ${parseInt(screens.md) - 1}px)`]: {
      paddingTop: '1rem',
    },
    [`(min-width: ${screens.md})`]: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      paddingLeft: '1rem',
    },
  },
});

const tutorSubheading = style({
  fontSize: '1rem',
  paddingBottom: '1rem',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      fontSize: '1.125rem',
    },
  },
});

const tutorTitle = style({
  fontSize: '1.125rem',
  fontWeight: '700',

  '@media': {
    [`(min-width: ${screens.md})`]: {
      fontSize: '1.5rem',
    },
  },
});

const wrapperBox = style({
  backgroundColor: 'white',
  borderRadius: '4px',
  boxShadow: '0px 1px 0px 0px rgba(23, 25, 29, 0.25), 0 1px 2px 0 rgba(0,0,0,0.2)',
  display: 'flex',
  flexDirection: 'column',
});

export {
  avatarButton,
  buttonBox,
  divider,
  insideBiographyBox,
  middleBox,
  middleBoxColumn,
  middleBoxHeaders,
  styledAvatar,
  styledLinkUnderlined,
  topBox,
  tutorBox,
  tutorInfoBox,
  tutorSubheading,
  tutorTitle,
  wrapperBox,
};
