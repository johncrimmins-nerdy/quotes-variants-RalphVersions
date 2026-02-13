import { styled } from '@mui/material/styles';
import { Box, RadioGroup, Typography } from '@mui/material';

const RadioBox = styled(Box)(({ theme }) => ({
  paddingTop: '1.5rem',
  paddingBottom: '1.5rem',
  paddingLeft: '1rem',
  paddingRight: '1rem',
}));

const RadioGroupStyled = styled(RadioGroup)(({ theme }) => ({
  maxWidth: '30rem',
}));

const FormControlBoxStyled = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
}));

const IconInnerBox = styled(Box)(({ theme }) => ({
  paddingLeft: '0.25rem',
}));

const IconGroupBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
}));

const StyledTypography = styled(Typography)(({ theme }) => ({
  fontWeight: 'bold',
}));

export {
  RadioBox,
  FormControlBoxStyled,
  IconInnerBox,
  IconGroupBox,
  RadioGroupStyled,
  StyledTypography,
};
