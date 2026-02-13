import {
  PaymentErrorMessage,
  getBraintreeFailureReason,
  getFailureReason,
  getInternalFailureReason,
} from './helpers';

const internalErrors = [
  {
    message: "the quote '123' is expired, expiration time '2021-10-26T16:00:00.000Z'",
    type: 'expired_quote',
  },
  {
    message: 'Unexpected error, unable to create or fetch student',
    type: 'general_failure',
  },
];

const braintreeErrors = [
  {
    message:
      'Failed to process the payment: the provided payment params are not valid - Invalid Credit Card Number',
    type: 'card_info_issue',
  },
  {
    message:
      'Failed to process the payment: the provided payment params are not valid - Call Issuer. Pick Up Card.',
    type: 'card_inactive',
  },
  {
    message:
      'Failed to process the payment: the provided payment params are not valid - Cannot Authorize at this time (Policy)',
    type: 'card_declined',
  },
  {
    message:
      'Failed to process the payment: the provided payment params are not valid - Expired Card',
    type: 'card_expired',
  },
  {
    message:
      'Failed to process the payment: the provided payment params are not valid - Insufficient Funds',
    type: 'no_funds_or_limit_exceeded',
  },
];

describe('error helper functions', () => {
  describe('getInternalFailureReason', () => {
    internalErrors.forEach((error) => {
      it(`returns ${error.type} error`, () => {
        expect(getInternalFailureReason({ message: error.message })).toBe(
          PaymentErrorMessage[error.type]
        );
      });
    });
  });

  describe('getBraintreeFailureReason', () => {
    braintreeErrors.forEach((error) => {
      it(`returns ${error.type} error`, () => {
        expect(getBraintreeFailureReason({ message: error.message })).toBe(
          PaymentErrorMessage[error.type]
        );
      });
    });
  });

  describe('getFailureReason', () => {
    Array.from([...internalErrors, ...braintreeErrors]).forEach((error) => {
      it(`returns ${error.type} error`, () => {
        expect(getFailureReason({ message: error.message })).toBe(PaymentErrorMessage[error.type]);
      });
    });
  });
  it('gracefully handles unknown errors', () => {
    expect(getFailureReason(null)).toBe(PaymentErrorMessage.general_failure);
  });
});
