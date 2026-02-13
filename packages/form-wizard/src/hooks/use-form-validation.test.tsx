import { findByText, fireEvent, render } from '@testing-library/react';
import useFormValidation from './use-form-validation';

describe('useFormValidation', () => {
  function Component() {
    const [validationErrors, withFormValidation] = useFormValidation();
    async function validate(callback) {
      withFormValidation(callback);
    }

    return (
      <>
        <div data-testid="validation">{JSON.stringify(validationErrors)}</div>
        <button onClick={() => validate(() => {})}>Validate</button>
        <button
          onClick={() =>
            validate(() => {
              throw 'Form is invalid';
            })
          }
        >
          Invalidate
        </button>
        <button
          onClick={() =>
            validate(() => {
              throw { field: ['invalid'] };
            })
          }
        >
          Invalidate field
        </button>
        <button
          onClick={() =>
            validate(() => {
              throw new Error('Unexpected');
            })
          }
        >
          Throw exception
        </button>
      </>
    );
  }

  it('tracks form validation', async () => {
    const { container } = render(<Component />);

    fireEvent.click(await findByText(container, 'Invalidate field'));
    expect(await findByText(container, '{"field":["invalid"]}')).toBeTruthy();

    fireEvent.click(await findByText(container, 'Invalidate'));
    expect(await findByText(container, '{"custom":["Form is invalid"]}')).toBeTruthy();

    fireEvent.click(await findByText(container, 'Validate'));
    expect(await findByText(container, '{}')).toBeTruthy();

    fireEvent.click(await findByText(container, 'Throw exception'));
    expect(await findByText(container, '{"custom":["Unexpected"]}')).toBeTruthy();
  });
});
