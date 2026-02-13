import { fireEvent, getByLabelText, getByText, render } from '@testing-library/react';
import TextInput from './text-input';

describe('TextInput', () => {
  const props: React.ComponentProps<typeof TextInput> = {
    name: '',
    type: 'text',
    value: '',
    onInput: jest.fn(),
    onNext: jest.fn(),
    required: false,
    text: 'Text',
  };

  it('renders text box', async () => {
    const { container } = render(<TextInput {...props} />);
    expect(container).toMatchSnapshot();
  });

  it('shows an asterisk next to required fields', async () => {
    const { container } = render(<TextInput {...props} required />);
    expect(getByLabelText(container, 'Text *')).toBeTruthy();
  });

  it('sends input value changes', async () => {
    const { container } = render(<TextInput {...props} />);
    fireEvent.change(getByLabelText(container, 'Text'), { target: { value: 'new value' } });
    expect(props.onInput).toHaveBeenCalledWith('new value');
  });

  it('can press Enter to proceed', async () => {
    const { container } = render(<TextInput {...props} />);
    fireEvent.keyDown(getByLabelText(container, 'Text'), { key: 'Enter' });
    expect(props.onNext).toHaveBeenCalledTimes(1);
  });

  it('renders validation errors', async () => {
    const { container } = render(<TextInput {...props} validationErrors={['Error happened!']} />);
    expect(getByText(container, 'Error happened!')).toBeTruthy();
  });

  it('renders a checkmark when valid', async () => {
    const { container } = render(<TextInput {...props} value="valid" />);
    expect(container).toMatchSnapshot();
  });
});
