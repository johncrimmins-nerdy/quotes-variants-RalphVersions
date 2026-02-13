import { fireEvent, getByLabelText, render } from '@testing-library/react';
import { useParams } from 'next/navigation';
import { getZipCodeLengthFromSlug } from './country-config';
import ZipCodeInput from './zip-code-input';

jest.mock('next/navigation', () => ({
  ...jest.requireActual('next/navigation'),
  useParams: jest.fn(),
}));

describe('ZipCodeInput', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('renders zip_code input', async () => {
    useParams.mockReturnValue({ slug: [, 'en'] });
    const { container } = render(
      <ZipCodeInput onInput={jest.fn()} onNext={jest.fn()} text="" type="zip_code" />
    );

    expect(getByLabelText(container, 'Zip Code')).toBeTruthy();
    expect(container.querySelector('input').type).toEqual('text');
    expect(container.querySelector('input').name).toEqual('zip_code');
    expect(container.querySelector('input').maxLength).toEqual(5);
  });

  it('auto-formats input', async () => {
    const onInput = jest.fn();
    useParams.mockReturnValue({ slug: [, 'es'] });

    const { container } = render(
      <ZipCodeInput onInput={onInput} onNext={jest.fn()} text="" type="zip_code" />
    );

    fireEvent.change(getByLabelText(container, 'Zip Code'), { target: { value: 'a1a 1a1' } });
    expect(onInput).toHaveBeenCalledWith('A1A 1A1');
    expect(container.querySelector('input').maxLength).toEqual(10);
  });
});

describe('getZipCodeLengthFromSlug', () => {
  it('returns 5 for US', () => {
    expect(getZipCodeLengthFromSlug([, 'us'])).toEqual(5);
  });

  it('returns 5 for en', () => {
    expect(getZipCodeLengthFromSlug([, 'en'])).toEqual(5);
  });

  it('returns 10 for unknown', () => {
    expect(getZipCodeLengthFromSlug([, 'unknown'])).toEqual(10);
  });
});
