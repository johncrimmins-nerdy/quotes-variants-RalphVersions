import { fireEvent, getByText, render } from '@testing-library/react';
import AgreeToTermsInput from './agree-to-terms-input';

describe('AgreeToTermsInput', () => {
  it('renders agree to terms input with checkbox and terms link', () => {
    const { container, getByRole } = render(
      <AgreeToTermsInput onInput={jest.fn()} onNext={jest.fn()} type="agree_to_terms" />
    );

    const checkbox = getByRole('checkbox') as HTMLInputElement;
    const termsLink = getByText(container, 'Terms of Use');
    expect(checkbox).toBeTruthy();
    expect(checkbox.name).toEqual('dialer_consent_accepted');
    expect(termsLink).toBeTruthy();
    expect(termsLink.getAttribute('href')).toEqual('/terms-of-use');
  });

  it('calls onInput with undefined when required checkbox is unchecked', () => {
    const onInput = jest.fn();
    const { getByRole } = render(
      <AgreeToTermsInput
        onInput={onInput}
        onNext={jest.fn()}
        required
        type="agree_to_terms"
        value
      />
    );

    const checkbox = getByRole('checkbox') as HTMLInputElement;
    fireEvent.click(checkbox);

    expect(onInput).toHaveBeenCalledWith(undefined);
  });
});
