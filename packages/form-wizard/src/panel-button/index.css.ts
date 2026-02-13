import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { style } from '@vanilla-extract/css';

const button = style({
  fontSize: '1.125rem',
  fontWeight: 600,
  lineHeight: 1.33,
  alignItems: 'center',
  backgroundColor: tokens.ref.palette.primary[20],
  backgroundImage: 'none',
  border: 0,
  borderRadius: '2rem',
  boxShadow: 'none',
  boxSizing: 'border-box',
  color: '#FFFFFF',
  cursor: 'pointer',
  display: 'inline-flex',
  flex: 1,
  fontFamily: 'Poppins, sans-serif',
  fontFeatureSettings: 'inherit',
  fontVariationSettings: 'inherit',
  height: '3rem',
  justifyContent: 'center',
  letterSpacing: 'unset',
  margin: 0,
  minWidth: '64px',
  outline: 0,
  padding: '6px 16px',
  paddingLeft: '2rem',
  paddingRight: '2rem',
  position: 'relative',
  tabSize: 4,
  textDecoration: 'none',
  textTransform: 'none',
  transition:
    'background-color 300ms cubic-bezier(0.5, 2.5, 0.7, 0.7) 0ms, box-shadow 300ms cubic-bezier(0.5, 2.5, 0.7, 0.7) 0ms, transform 300ms cubic-bezier(0.5, 2.5, 0.7, 0.7) 0ms',
  userSelect: 'none',
  verticalAlign: 'middle',
  WebkitAppearance: 'none',
  WebkitFontSmoothing: 'antialiased',
  WebkitTapHighlightColor: 'transparent',
  WebkitTextSizeAdjust: '100%',
  width: '100%',

  ':active': {
    boxShadow: '0 0.125rem 0 #0D0C3C',
    msTransform: 'translateY(0.125rem)',
    transform: 'translateY(0.125rem)',
    WebkitTransform: 'translateY(0.125rem)',
  },
  ':focus': {
    boxShadow: 'none',
    msTransform: 'translateY(0.125rem)',
    transform: 'translateY(0.125rem)',
    WebkitTransform: 'translateY(0.125rem)',
  },
  ':hover': {
    backgroundColor: '#3D3D63',
    boxShadow: '0 0.25rem 0 #0D0C3C',
    msTransform: 'translateY(-0.25rem)',
    textDecoration: 'none',
    transform: 'translateY(-0.25rem)',
    WebkitTransform: 'translateY(-0.25rem)',
  },
});

const fullWidth = style({ width: '100%' });

export { button, fullWidth };
