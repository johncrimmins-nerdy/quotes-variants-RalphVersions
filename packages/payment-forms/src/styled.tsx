import { styled } from '@mui/material/styles';
import { Box, TextField } from '@mui/material';

const OuterBox = styled(Box)(({ theme }) => ({
  width: '100%',
  paddingTop: '0.5rem',
}));

const CreditCardTextField = styled(TextField)(({ theme }) => ({
  width: '100%',
}));

const DateCVVTextField = styled(TextField)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  paddingTop: '1.5rem',
}));

const CVVTextField = styled(TextField)(({ theme }) => ({
  width: '40%',
}));

const DateTextField = styled(TextField)(({ theme }) => ({
  width: '60%',
  paddingRight: '0.5rem',
}));

export { OuterBox, CreditCardTextField, DateCVVTextField, DateTextField, CVVTextField };
