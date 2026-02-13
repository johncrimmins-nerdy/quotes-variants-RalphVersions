import { getByLabelText, render } from '@testing-library/react';
import FullNameInput from './full-name-input';

describe('FullNameInput', () => {
  it('renders full_name input', async () => {
    const { container } = render(
      <FullNameInput onInput={jest.fn()} onNext={jest.fn()} text="" type="full_name" />
    );

    expect(getByLabelText(container, 'Full Name')).toBeTruthy();
    expect(container.querySelector('input').type).toEqual('text');
    expect(container.querySelector('input').name).toEqual('full_name');
  });
});
