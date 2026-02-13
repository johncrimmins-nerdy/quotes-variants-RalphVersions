import {
  emailRules,
  passwordRules,
  phoneNumberRules,
  zipCodeRules,
} from './input-validation-rules';

describe('US country code', () => {
  describe('passwordRules', () => {
    describe('complex', () => {
      it('returns true if password is valid', () => {
        expect(passwordRules.validate.complex('Password1')).toBe(true);
      });

      it('returns error message if password does not follow all the patterns', () => {
        expect(passwordRules.validate.complex('password')).toBe(
          'Password must be at least 8 characters long and include one number, one upper case, and one lower case letter.'
        );
      });
    });
  });

  describe('emailRules', () => {
    describe('pattern', () => {
      it('returns true if email is valid', () => {
        expect(emailRules.pattern.value.test('test@example.com')).toBe(true);
      });

      it('returns error message if email is invalid', () => {
        expect(emailRules.pattern.value.test('test')).toBe(false);
      });
    });
  });

  describe('phoneNumberRules', () => {
    describe('complex', () => {
      it('returns true if phone number is valid', async () => {
        expect(await phoneNumberRules().validate.complex('(+1) 234 234 2343')).toBe(true);
      });

      it('returns error message if phone number is invalid', async () => {
        expect(await phoneNumberRules().validate.complex('123')).toBe('Phone number is not valid');
      });
    });
  });

  describe('zipCodeRules', () => {
    describe('length', () => {
      it('US validations', () => {
        const usValidator = zipCodeRules() as any;
        expect(usValidator.maxLength.value).toBe(5);
        expect(usValidator.maxLength.message).toBe(
          'Invalid zip code. Please enter a valid 5-digit zip code.'
        );
      });
      it('GB/CA validations', async () => {
        const ukValidator = (await zipCodeRules('GB')) as any;
        const canadaValidator = (await zipCodeRules('CA')) as any;
        expect(canadaValidator.maxLength.value).toBe(6);
        expect(canadaValidator.maxLength.message).toBe(
          'Invalid postal code. Please enter a valid 6-character postal code.'
        );
        expect(ukValidator.maxLength.value).toBe(8);
        expect(ukValidator.maxLength.message).toBe(
          'Invalid postal code. Please enter a valid 8-character postal code.'
        );
      });
    });
    describe('complex', () => {
      it('returns true if zip code is valid', async () => {
        expect(await zipCodeRules().validate.complex('12345')).toBe(true);
      });

      it('returns error message if zip code is invalid', async () => {
        expect(await zipCodeRules().validate.complex('123')).toBe('Zip code is not valid');
      });
    });
  });
});

describe('GB country code', () => {
  describe('phoneNumberRules', () => {
    it('returns true for valid phone number', async () => {
      expect(await phoneNumberRules('GB').validate.complex('(+44) 7911 123456')).toBe(true);
    });

    it('returns false for invalid phonen umber', async () => {
      expect(await phoneNumberRules('GB').validate.complex('(+1) 642 525 4444')).toBe(
        'Phone number is not valid'
      );
    });
  });

  describe('zipCodeRules', () => {
    it('returns true for valid zip code', async () => {
      expect(await zipCodeRules('GB').validate.complex('SW1W0NY')).toBe(true);
    });

    it('returns error message for invalid zip code', async () => {
      expect(await zipCodeRules('GB').validate.complex('91210')).toBe('Postal code is not valid');
    });
  });
});

describe('CA country code', () => {
  describe('phoneNumberRules', () => {
    it('returns true for valid phone number', async () => {
      expect(await phoneNumberRules('CA').validate.complex('(+1) 250 555 0199')).toBe(true);
    });

    it('returns false for invalid phonen umber', async () => {
      expect(await phoneNumberRules('CA').validate.complex('(+44) 7911 123456')).toBe(
        'Phone number is not valid'
      );
    });
  });

  describe('zipCodeRules', () => {
    it('returns true for valid zip code', async () => {
      expect(await zipCodeRules('CA').validate.complex('M4B1G5')).toBe(true);
    });

    it('returns error message for invalid zip code', async () => {
      expect(await zipCodeRules('CA').validate.complex('91210')).toBe('Postal code is not valid');
    });
  });
});
