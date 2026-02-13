import { fireEvent, render } from '@testing-library/react';
import CheckboxInput from './checkbox-input';

describe('CheckboxInput', () => {
  const props = {
    name: 'testCheckbox',
    onInput: jest.fn(),
    onNext: jest.fn(),
    required: false,
    text: 'Test Checkbox',
    type: 'checkbox',
    value: false,
  };

  it('renders checkbox', () => {
    const { container } = render(<CheckboxInput {...props} />);
    expect(container).toMatchSnapshot();
  });

  it('handles checkbox changes', () => {
    const { getByRole } = render(<CheckboxInput {...props} />);
    const checkbox = getByRole('checkbox');
    fireEvent.click(checkbox);

    expect(props.onInput).toHaveBeenCalledWith(true);
  });

  it('renders validation errors', () => {
    const validationErrors = ['Error occurred!'];
    const { getByText } = render(<CheckboxInput {...props} validationErrors={validationErrors} />);
    expect(getByText('Error occurred!')).toBeInTheDocument();
  });
});
