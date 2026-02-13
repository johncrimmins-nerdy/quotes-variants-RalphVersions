import { render } from '@testing-library/react';
import FormInput from './form-input';

jest.mock('./form-input/email-input', () => 'vt-email');
jest.mock('./form-input/full-name-input', () => 'vt-full-name');
jest.mock('./form-input/phone-number-input', () => 'vt-phone-number');
jest.mock('./form-input/text-input', () => 'vt-text');
jest.mock('./form-input/zip-code-input', () => 'vt-zip-code');

const defaults: React.ComponentProps<typeof FormInput> = {
  type: '',
  name: '',
  required: false,
  text: '',
  value: '',
  onInput: jest.fn(),
  onNext: jest.fn(),
};

describe('FormInput', () => {
  it('renders known form inputs', async () => {
    for (const type of ['email', 'full-name', 'phone-number', 'text', 'zip-code']) {
      const { container } = render(<FormInput {...defaults} type={type} />);
      expect(container).toMatchSnapshot(type);
      expect(container.querySelector(`vt-${type}`)).toBeDefined();
      expect(container.querySelector('.bg-background')).toBeDefined();
    }
  });

  it('returns null for unfound inputs', async () => {
    const { container } = render(<FormInput {...defaults} type="unknown" />);
    expect(container.firstElementChild).toBeNull();
  });
});
