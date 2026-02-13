import AmexIcon from '@nrdy-marketing-engine/payment-forms/src/amex.svg?svgr';
import CreditCardForm, {
  CreditCardInfo,
} from '@nrdy-marketing-engine/payment-forms/src/credit-card-form';
import MasterCardIcon from '@nrdy-marketing-engine/payment-forms/src/master-card.svg?svgr';
import PaypalIcon from '@nrdy-marketing-engine/payment-forms/src/paypal.svg?svgr';
import VisaIcon from '@nrdy-marketing-engine/payment-forms/src/visa.svg?svgr';
import { RadioDropdown } from '@nrdy-marketing-engine/radio-dropdown';
import { useCallback, useMemo } from 'react';
import { UseFormSetValue } from 'react-hook-form';
import { CartState } from '../../../../@types/cart-state';

interface PaymentFieldsProps {
  setValue: UseFormSetValue<CartState>;
}

function PaymentFields({ setValue }: PaymentFieldsProps) {
  const handleDropdownChange = useCallback(
    (value: string) => setValue('paymentMethod', value === '0' ? 'creditCard' : 'paypal'),
    [setValue]
  );

  const handleCreditCardChange = useCallback(
    (value: CreditCardInfo) => setValue('creditCardInfo', value),
    [setValue]
  );

  const items = useMemo(
    () => [
      {
        label: 'Credit card',
        content: <CreditCardForm onChange={handleCreditCardChange} />,
        icons: [
          <AmexIcon alt="Amex" aria-label="Amex" />,
          <VisaIcon alt="Visa" aria-label="Visa" />,
          <MasterCardIcon alt="MasterCard" aria-label="MasterCard" />,
        ],
      },
      {
        icons: [<PaypalIcon alt="Paypal" aria-label="Paypal" />],
      },
    ],
    [handleCreditCardChange]
  );

  return <RadioDropdown items={items} onChange={handleDropdownChange} />;
}

export default PaymentFields;
