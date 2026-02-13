import { act, render } from '@testing-library/react';
import Cookies from 'js-cookie';
import StickyPhoneNumber from '.';

jest.mock('js-cookie', () => ({
  get: jest.fn(),
  set: jest.fn(),
}));

describe('StickyPhoneNumber', () => {
  it('sets the sticky phone number', () => {
    const defaultNumber = '4444444444';
    act(() => render(<StickyPhoneNumber phoneNumber={defaultNumber} />));
    expect(Cookies.set).toHaveBeenCalledWith('sticky_phone_number_', defaultNumber, {
      expires: 365,
    });
  });
});
