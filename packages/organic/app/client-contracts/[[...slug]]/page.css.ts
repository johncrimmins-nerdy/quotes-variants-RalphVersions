import { screens } from '@nrdy-marketing-engine/theming/src/screens';
import typography from '@nrdy-marketing-engine/theming/src/typography';
import { globalStyle, style } from '@vanilla-extract/css';

const typographyPath = typography.typography.DEFAULT.css;

const scrollOffset = {
  scrollMarginTop: '70px',

  '@media': {
    [`(min-width: ${screens.xl})`]: {
      scrollMarginTop: '80px',
    },
  },
};

export const bodyStyles = style({
  marginLeft: 'auto',
  marginRight: 'auto',
  maxWidth: '1200px',
  padding: '1.5rem',
  textAlign: 'left',
});

const sharedBodyStyles = {
  fontSize: '1rem',
  fontWeight: '400',
  lineHeight: '1.5rem',
  ...scrollOffset,
};

const sharedTableStyles = {
  borderColor: 'black',
  borderStyle: 'solid',
  borderWidth: '2px',
};

const generateHeadingStyles = (headingLevel) => ({
  fontSize: typographyPath[`h${headingLevel}`].fontSize,
  fontWeight: typographyPath[`h${headingLevel}`].fontWeight,
  lineHeight: typographyPath[`h${headingLevel}`].lineHeight,
  marginBottom: typographyPath[`h${headingLevel}`].marginBottom,
  ...scrollOffset,
});

globalStyle('.contract_body p', sharedBodyStyles);
globalStyle('.contract_body li', sharedBodyStyles);
globalStyle('.contract_body ol', sharedBodyStyles);

globalStyle('.contract_body h1', generateHeadingStyles(1));
globalStyle('.contract_body h2', generateHeadingStyles(2));
globalStyle('.contract_body h3', generateHeadingStyles(3));
globalStyle('.contract_body h4', generateHeadingStyles(4));

globalStyle('.contract_body h5', {
  fontSize: '1rem',
  fontWeight: '500',
  lineHeight: '1.5rem',
  marginBottom: '1rem',
  ...scrollOffset,
});

globalStyle('.contract_body ul', {
  listStyle: 'inherit',
  paddingLeft: '2rem',
  paddingTop: '1rem',
  paddingBottom: '1rem',
  ...sharedBodyStyles,
});

globalStyle('.contract_body a', {
  color: '#4d6dd1',
  textDecoration: 'underline',
});

globalStyle('.contract_body table', {
  display: 'block',
  margin: '0 auto',
  overflowX: 'auto',
  tableLayout: 'fixed',
  textAlign: 'center',
  whiteSpace: 'normal',
});

globalStyle('.contract_body tbody', sharedTableStyles);
globalStyle('.contract_body tr', sharedTableStyles);

globalStyle('.contract_body td', {
  minWidth: '10rem',
  padding: '1rem',
  ...sharedTableStyles,
});
