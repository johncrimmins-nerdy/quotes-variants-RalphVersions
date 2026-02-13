import InputMask from '@iam4x/react-input-mask';
import { Box } from '@mui/material';
import InputAdornment from '@mui/material/InputAdornment';
import { useRef, useState } from 'react';
import AmexIcon from './amex.svg?svgr';
import MasterCardIcon from './master-card.svg?svgr';
import { CVVTextField, CreditCardTextField, DateTextField, OuterBox } from './styled';
import VisaIcon from './visa.svg?svgr';

export interface CreditCardInfo {
  cardNumber: string;
  cvv: string;
  expirationDate: string;
}

function CreditCardForm({ onChange }: { onChange?: (value: CreditCardInfo) => void }) {
  const [cardType, setCardType] = useState(null);
  const refCardNumber = useRef<HTMLInputElement>(null);
  const refExpirationDate = useRef<HTMLInputElement>(null);
  const refCVV = useRef<HTMLInputElement>(null);

  const handleCreditCardChange = (value: string) => {
    if (value.length === 0) {
      return;
    }

    const cardTypeMap = {
      '3': <AmexIcon alt="Amex" />,
      '4': <VisaIcon alt="Visa" />,
      '2': <MasterCardIcon alt="MasterCard" />,
      '5': <MasterCardIcon alt="MasterCard" />,
    };

    const firstChar = value[0];
    const cardType = cardTypeMap[firstChar] || null;
    setCardType(cardType);
  };

  const handleChange = () => {
    handleCreditCardChange(refCardNumber.current?.value);
    onChange &&
      onChange({
        cardNumber: refCardNumber.current?.value,
        expirationDate: refExpirationDate.current?.value,
        cvv: refCVV.current?.value,
      });
  };

  return (
    <OuterBox>
      <CreditCardTextField
        InputLabelProps={{ shrink: true }}
        InputProps={{
          endAdornment: <InputAdornment position="end">{cardType}</InputAdornment>,
        }}
        inputRef={refCardNumber}
        label="Card number"
        onChange={handleChange}
        variant="outlined"
      />

      <Box marginTop={3}>
        <InputMask mask="99/99" onChange={handleChange}>
          <DateTextField
            InputLabelProps={{ shrink: true }}
            inputRef={refExpirationDate}
            label="Expiration date (MM/YY)"
            variant="outlined"
          />
        </InputMask>
        <CVVTextField
          InputLabelProps={{ shrink: true }}
          inputProps={{ maxLength: 3 }}
          inputRef={refCVV}
          label="CVV (3 digits)"
          onChange={handleChange}
          placeholder="XXX"
          variant="outlined"
        />
      </Box>
    </OuterBox>
  );
}

export default CreditCardForm;
