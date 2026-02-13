import vtRequestId from '@nrdy-marketing-engine/api-fetch/src/vt-request-id';
import { EventEmitter, EventEmitterContext } from '@nrdy-marketing-engine/eventing';
import { track } from '@nrdy-marketing-engine/tracking';
import { findByText, getByText, queryByText, render, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AnyStep, StepData } from '../@types/step-data';
import Form from './form';
import FormWithContext from './form-with-context';
import validate from './validate';

jest.mock('@nrdy-marketing-engine/api-fetch/src/vt-request-id');
const mockVtRequestId = vtRequestId as jest.MockedFunction<typeof vtRequestId>;

jest.mock('@nrdy-marketing-engine/tracking', () => ({
  track: jest.fn(),
}));

jest.mock('./panel', () => ({
  __esModule: true,
  default: ({ stepName, onBack, onNext, onInput, formData, validationErrors }) => (
    <div>
      <span data-testid="id">{stepName}</span>
      <span data-testid="fields">{JSON.stringify(formData)}</span>
      <button onClick={() => onInput({ [stepName]: 'set' })}>Set value</button>
      <button onClick={onBack}>Back</button>
      <button onClick={onNext}>Next</button>
      <span data-testid="validation">Validation: {JSON.stringify(validationErrors)}</span>
    </div>
  ),
  isPanel: () => true,
}));

jest.mock('./validate');
const validateMock = validate as jest.MockedFunction<typeof validate>;

beforeEach(() => {
  validateMock.mockClear();
  validateMock.mockReturnValue(Promise.resolve());
  jest.spyOn(console, 'log').mockImplementation();
});

describe('Form', () => {
  it('tracks panel load event', async () => {
    const steps: StepData[] = [{ stepName: '1', _modelApiKey: 'panel_multiple_choice' }];
    const { container } = render(<Form steps={steps} />);

    await waitFor(() => {
      expect(track).toHaveBeenCalledWith('lead-form', {
        category: 'form_wizard_panel',
        label: 'formWizard_1_load',
        target: 'formWizard_1_load',
        dataAttributes: {
          leadFormAction: 'formWizard.1.load',
        },
      });
    });
  });

  it('tracks panel start event', async () => {
    const steps: StepData[] = [{ stepName: '1', _modelApiKey: 'panel_multiple_choice' }];
    const { container } = render(<Form steps={steps} />);

    await userEvent.click(getByText(container, 'Next'));

    await waitFor(() => {
      expect(track).toHaveBeenCalled();
      expect(track).toHaveBeenCalledWith('lead-form', {
        category: 'form_wizard_panel',
        label: 'formWizard_start',
        target: 'formWizard_start',
        dataAttributes: {
          leadFormAction: 'formWizard_start',
        },
      });
    });
  });

  it('tracks a stack of panels', async () => {
    const steps: StepData[] = [
      { stepName: '1', _modelApiKey: 'panel_multiple_choice' },
      { stepName: '2', _modelApiKey: 'panel_multiple_choice' },
      { stepName: '3', _modelApiKey: 'panel_multiple_choice' },
    ];

    const { container } = render(<Form steps={steps} />);
    expect(container).toMatchSnapshot();
    expect(await findByText(container, '1')).toBeTruthy();

    await userEvent.click(getByText(container, 'Next'));
    expect(await findByText(container, '2')).toBeTruthy();

    await userEvent.click(getByText(container, 'Next'));
    expect(await findByText(container, '3')).toBeTruthy();

    await userEvent.click(getByText(container, 'Back'));
    expect(await findByText(container, '2')).toBeTruthy();

    await userEvent.click(getByText(container, 'Back'));
    expect(await findByText(container, '1')).toBeTruthy();
  });

  it('fires track calls after panel completions', async () => {
    const steps: StepData[] = [
      { stepName: '1', _modelApiKey: 'panel_multiple_choice' },
      { stepName: '2', _modelApiKey: 'panel_multiple_choice' },
    ];

    const { container } = render(<Form steps={steps} />);

    await userEvent.click(getByText(container, 'Next'));

    await waitFor(() => {
      expect(track).toHaveBeenCalledWith('lead-form', {
        category: 'form_wizard_panel',
        dataAttributes: {
          leadFormAction: 'formWizard.1.complete',
          leadFormName: undefined,
        },
        label: 'formWizard_1_complete',
        target: 'formWizard_1_complete',
      });
    });
  });

  it('has the correct dataAttributes when providing context through FormWithContext', async () => {
    const steps: StepData[] = [
      { stepName: '1', _modelApiKey: 'panel_multiple_choice' },
      { stepName: '2', _modelApiKey: 'panel_multiple_choice' },
    ];

    const { container } = render(
      <FormWithContext leadForm={{ slug: 'test-slug' }} steps={steps} />
    );

    await userEvent.click(getByText(container, 'Next'));

    await waitFor(() => {
      expect(track).toHaveBeenCalledWith('lead-form', {
        category: 'form_wizard_panel',
        dataAttributes: {
          leadFormAction: 'formWizard.1.complete',
          leadFormName: 'test-slug',
        },
        label: 'formWizard_1_complete',
        target: 'formWizard_1_complete',
      });
    });
  });

  it('handles data changes', async () => {
    const steps: StepData[] = [
      { stepName: '1', _modelApiKey: 'panel_multiple_choice' },
      { stepName: '2', _modelApiKey: 'panel_multiple_choice' },
      { stepName: '3', _modelApiKey: 'panel_multiple_choice' },
    ];

    const { container } = render(<Form steps={steps} />);
    expect(await findByText(container, '1')).toBeTruthy();

    await userEvent.click(getByText(container, 'Set value'));
    expect(await findByText(container, '{"1":"set"}')).toBeTruthy();

    await userEvent.click(getByText(container, 'Next'));
    expect(await findByText(container, '2')).toBeTruthy();

    await userEvent.click(getByText(container, 'Set value'));
    expect(await findByText(container, '{"1":"set","2":"set"}')).toBeTruthy();
  });

  it('validates on next', async () => {
    validateMock.mockRejectedValueOnce({ foo: ['Error'] });

    const steps: StepData[] = [{ stepName: '1', _modelApiKey: 'panel_multiple_choice' }];
    const { container } = render(<Form steps={steps} />);
    await userEvent.click(getByText(container, 'Next'));

    expect(await findByText(container, 'Validation: {"foo":["Error"]}')).toBeTruthy();
  });

  it('formats full name for extra spaces', async () => {
    const steps: AnyStep[] = [
      {
        stepName: 'full_name',
        _modelApiKey: 'panel_form_input',
        inputFields: [
          {
            name: 'full_name',
            type: 'full_name',
            text: 'Full name',
            required: true,
          },
        ],
      },
    ];
    const { container } = render(
      <Form
        initialData={{
          full_name: 'John  Test  Name ',
        }}
        steps={steps}
      />
    );
    await userEvent.click(getByText(container, 'Next'));

    expect(await findByText(container, '{"full_name":"John Test Name"}')).toBeInTheDocument();
  });

  it('calls tracking on validation error on click of next for zip code', async () => {
    validateMock.mockRejectedValueOnce({ full_name: ['Zip code is not valid'] });
    mockVtRequestId.mockReturnValue('1234');

    const steps: AnyStep[] = [
      {
        stepName: 'zip_code',
        _modelApiKey: 'panel_form_input',
        inputFields: [
          {
            name: 'zip_code',
            type: 'zip_code',
            text: 'Zip code',
            required: true,
          },
        ],
      },
    ];
    const { container } = render(
      <Form
        initialData={{
          zip_code: '999',
        }}
        steps={steps}
      />
    );
    await userEvent.click(getByText(container, 'Next'));

    await waitFor(() => {
      expect(track).toHaveBeenCalledWith('validation_error', {
        category: 'inputValidationError',
        label: 'zip_code',
        text: 'Zip code is not valid',
        target: '999',
        request_id: '1234',
        newrelicMetadata: {},
      });
    });
  });

  it('validates again on input', async () => {
    validateMock
      .mockRejectedValueOnce({ foo: ['Error'] })
      .mockRejectedValueOnce({ foo: ['Error 2'] })
      .mockResolvedValue();

    const steps: StepData[] = [{ stepName: '1', _modelApiKey: 'panel_multiple_choice' }];
    const { container } = render(<Form steps={steps} />);
    await userEvent.click(getByText(container, 'Next'));
    expect(await findByText(container, 'Validation: {"foo":["Error"]}')).toBeTruthy();

    // first "set value" trigger will fail
    await userEvent.click(getByText(container, 'Set value'));
    expect(await findByText(container, 'Validation: {"foo":["Error 2"]}')).toBeTruthy();

    // second "set value" trigger will succeed (pretend that we have fixed the input)
    await userEvent.click(getByText(container, 'Set value'));
    expect(await findByText(container, 'Validation: {}')).toBeTruthy();
  });

  it('triggers an event on going back from first panel', async () => {
    const emitter = new EventEmitter();
    const handler = jest.fn();
    const subscription = emitter.subscribe('CLOSE_FORM', handler);
    validateMock.mockResolvedValue();

    const steps: StepData[] = [{ stepName: '1', _modelApiKey: 'panel_multiple_choice' }];
    const { container } = render(
      <EventEmitterContext.Provider value={emitter}>
        <Form steps={steps} />
      </EventEmitterContext.Provider>
    );

    await userEvent.click(getByText(container, 'Back'));
    await waitFor(() => expect(handler).toHaveBeenCalledTimes(1));
    subscription.unsubscribe();
  });

  it('skips panel_interstitial when doing backwards navigation', async () => {
    const steps: StepData[] = [
      { stepName: '1', _modelApiKey: 'panel_multiple_choice' },
      { stepName: '2', _modelApiKey: 'panel_interstitial' },
      { stepName: '3', _modelApiKey: 'panel_multiple_choice' },
    ];

    const { container } = render(<Form steps={steps} />);
    expect(await findByText(container, '1')).toBeTruthy();

    await userEvent.click(getByText(container, 'Next'));
    expect(await findByText(container, '2')).toBeTruthy();

    await userEvent.click(getByText(container, 'Next'));
    expect(await findByText(container, '3')).toBeTruthy();

    await userEvent.click(getByText(container, 'Back'));
    expect(await queryByText(container, '2')).toBeFalsy();
  });

  it('handles panel_form_input', async () => {
    const steps: StepData[] = [
      { stepName: '1', _modelApiKey: 'panel_form_input' },
      { stepName: '2', _modelApiKey: 'panel_interstitial' },
      { stepName: '3', _modelApiKey: 'panel_multiple_choice' },
    ];

    const { container } = render(<Form steps={steps} />);
    expect(await findByText(container, '1')).toBeTruthy();

    await userEvent.click(getByText(container, 'Next'));
    expect(await findByText(container, '2')).toBeTruthy();
  });
});
