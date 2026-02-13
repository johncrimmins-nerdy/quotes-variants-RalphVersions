import { fireEvent, getAllByText, getByText, render } from '@testing-library/react';
import FormInputPanel from './form-input-panel';

jest.mock('../form-input', () => ({
  __esModule: true,
  default: ({ text, onInput, value }) => (
    <div>
      <span>input {text}</span>
      <button onClick={() => onInput(value)}>Set value</button>
    </div>
  ),
}));

describe('FormInputPanel', () => {
  it('renders panel with inputs', async () => {
    const fields = [
      { type: 'text', name: 'first', required: true, text: 'first' },
      { type: 'text', required: true, text: 'second' },
    ];

    const props: React.ComponentProps<typeof FormInputPanel> = {
      onInput: jest.fn(),
      _modelApiKey: 'panel_form_input',
      inputFields: fields,
      headline: 'The headline',
      content: 'The content',
      explainer: 'Explainer',
      backButton: {},
      continueButton: {},
      informationalContent: null,
      stepName: 'inputs',
      onNext: jest.fn(),
      onBack: jest.fn(),
      formData: {
        first: 'value1',
        text: 'value2',
      },
      validationErrors: {},
    };

    const { container } = render(<FormInputPanel {...props} />);
    expect(container).toMatchSnapshot();

    expect(getByText(container, 'The headline')).toBeDefined();
    expect(getByText(container, 'The content')).toBeDefined();
    expect(getByText(container, 'input first')).toBeDefined();
    expect(getByText(container, 'input second')).toBeDefined();

    fireEvent.click(getByText(container, 'Continue'));
    expect(props.onNext).toHaveBeenCalled();

    fireEvent.click(getByText(container, 'Back'));
    expect(props.onBack).toHaveBeenCalled();

    // trigger a value change on the first input
    fireEvent.click(getAllByText(container, 'Set value')[0]);
    expect(props.onInput).toHaveBeenCalledWith({ first: 'value1' });

    // trigger a value change on the second input
    fireEvent.click(getAllByText(container, 'Set value')[1]);
    expect(props.onInput).toHaveBeenCalledWith({ text: 'value2' });
  });
});
