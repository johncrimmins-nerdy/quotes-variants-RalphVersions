import { getByLabelText, render } from '@testing-library/react';
import EmailInput from './email-input';

describe('EmailInput', () => {
  it('renders email input', async () => {
    const { container } = render(
      <EmailInput onInput={jest.fn()} onNext={jest.fn()} text="" type="email" />
    );

    expect(getByLabelText(container, 'Email')).toBeTruthy();
    expect(container.querySelector('input').type).toEqual('email');
  });
});
