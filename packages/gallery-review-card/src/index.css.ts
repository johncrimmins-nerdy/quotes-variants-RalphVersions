import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { style } from '@vanilla-extract/css';

const avatarBox = style({
  paddingBottom: '1rem',
  paddingRight: '1rem',
});

const nameHeader = style({
  fontSize: '1.125rem',
  fontWeight: '700',
});

const styledLink = style({
  color: tokens.ref.palette.secondary[0],
  display: 'inline-block',
  fontSize: '.875em',
  marginTop: '.75rem',
  textDecoration: 'underline',

  selectors: {
    '&:after': {
      content: 'none',
    },
    '&:hover': {
      cursor: 'pointer',
    },
  },
});

const textBody = style({
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: '4',
  display: '-webkit-box',
  height: '6em',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
});

const textBodyExpanded = style({});

const wrapperBox = style({
  backgroundColor: tokens.ref.palette.secondary[100],
  borderRadius: '0.5rem',
  boxShadow: '0 1px 1px 0 rgba(0,0,0,0.14)',
  display: 'block',
  margin: '0rem',
  padding: '1rem',
});

export { avatarBox, nameHeader, styledLink, textBody, textBodyExpanded, wrapperBox };
