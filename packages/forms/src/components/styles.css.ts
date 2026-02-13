import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { style } from '@vanilla-extract/css';

const agreeToTermsLabel = style({
  fontSize: '0.75rem',
  letterSpacing: '0.025rem',
  lineHeight: '1rem',
});

const bottomSysSpace4 = style({ marginBottom: '1rem' });
const bottomSysSpace5 = style({ marginBottom: '1.25rem' });

const agreeToTermsWrapper = style({
  marginBottom: '0.875rem',
});

const bottomTextAndLink = style({
  marginTop: '1.5rem',
  textAlign: 'center',
});

const inputWrapper = style({
  marginBottom: '1.25rem',
});

const helperText = style({
  marginTop: '0.5rem',
});

const form = style({
  display: 'flex',
  flex: 1,
  flexDirection: 'column',
  height: '100%',
  justifyContent: 'space-between',
});

const passwordWrapper = style({
  marginBottom: '1.875rem',
  marginTop: '1.5rem',
});

const linkHoverUnderline = style({
  ':hover': {
    textDecoration: 'underline',
  },
  color: tokens.ref.palette.secondary[0],
  textDecoration: 'none',
});

const linkUnderline = style({
  color: tokens.ref.palette.secondary[0],
  textDecoration: 'underline',
});

const small = style({
  fontSize: '0.75rem',
  letterSpacing: '0.025rem',
  lineHeight: '1rem',
});

const title = style({
  fontSize: '1.5rem',
  fontWeight: 'bold',
  lineHeight: 1.25,
  marginBottom: '0.25rem',
});

const titleContainer = style({
  marginBottom: '2rem',
});

export {
  agreeToTermsLabel,
  agreeToTermsWrapper,
  bottomSysSpace4,
  bottomSysSpace5,
  bottomTextAndLink,
  form,
  helperText,
  inputWrapper,
  linkHoverUnderline,
  linkUnderline,
  passwordWrapper,
  small,
  title,
  titleContainer,
};
