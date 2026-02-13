import formatPhoneNumber from './format-phone-number';

interface PhoneProps {
  phoneNumber: string;
}

/**
 * Formats a phone number neatly.
 **/
function PhoneNumber({ phoneNumber }: PhoneProps) {
  return <>{formatPhoneNumber(phoneNumber)}</>;
}

export default PhoneNumber;
