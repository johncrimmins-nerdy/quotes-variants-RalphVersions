import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import useCheckoutCompletionRouting from '@nrdy-marketing-engine/cart/src/hooks/use-checkout-completion-routing';
import { useUserContext } from '@nrdy-marketing-engine/server/src/user/context';
import mockedWindowLocation from '@test/mocks/setups/mocked-window-location';
import { act, fireEvent, render, waitFor } from '@testing-library/react';
import WelcomeFirstLearnerForm from './welcome-first-learner-form';

jest.mock('@nrdy-marketing-engine/api-fetch');
const mockApiFetch = apiFetch as jest.MockedFunction<typeof apiFetch>;

jest.mock('@nrdy-marketing-engine/cart/src/hooks/use-checkout-completion-routing');
const mockUseCheckoutCompletionRouting = useCheckoutCompletionRouting as jest.MockedFunction<
  typeof useCheckoutCompletionRouting
>;

jest.mock('@nrdy-marketing-engine/server/src/user/context');
const mockUseUserContext = useUserContext as jest.MockedFunction<typeof useUserContext>;

describe('WelcomeFirstLearnerForm', () => {
  mockedWindowLocation();

  beforeAll(() => {
    jest.resetModules();

    mockUseUserContext.mockReturnValue({
      clientID: null,
      user: null,
    } as any);
    mockUseCheckoutCompletionRouting.mockReturnValue({
      enableRoutingEffects: jest.fn(),
    });

    mockApiFetch.mockImplementation(() => Promise.resolve({ ok: true }));
  });

  it('render welcome first learner form and all its values', () => {
    const { getByText, queryAllByText } = render(<WelcomeFirstLearnerForm thankYouAlert />);

    expect(getByText('Welcome to Varsity Tutors')).toBeInTheDocument();
    expect(
      getByText('With your membership you can add your entire household.')
    ).toBeInTheDocument();

    // one for label and one for the input field
    expect(queryAllByText('First Name').length).toBe(2);
    expect(queryAllByText('Last Name').length).toBe(2);
    expect(queryAllByText('Grade').length).toBe(2);

    // submit cta
    expect(getByText('Add Learner')).toBeInTheDocument();
  });

  it('unauthorized with create a console error on submit', async () => {
    const ogError = console.error;
    console.error = jest.fn();
    const { getByText, getByRole, container } = render(<WelcomeFirstLearnerForm thankYouAlert />);
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();

    fireEvent.change(getByRole('textbox', { name: 'First Name' }), { target: { value: 'John' } });
    fireEvent.change(getByRole('textbox', { name: 'Last Name' }), { target: { value: 'Doe' } });
    fireEvent.change(container.getElementsByClassName('MuiSelect-nativeInput')[0], {
      target: { value: '1' },
    });
    fireEvent.click(getByText('Add Learner'));

    await waitFor(() => {
      expect(consoleErrorSpy).toHaveBeenCalledWith('No client_id found');

      expect(getByText('An error has occured during the student creation.')).toBeInTheDocument();
    });

    console.error = ogError;
  });

  it('renders errors when first name / last name are not provided', async () => {
    const { getByRole, queryByText, getByText, findByText } = render(
      <WelcomeFirstLearnerForm thankYouAlert />
    );

    // click on fields and then unfocus to show errors
    expect(queryByText('First name is required')).not.toBeInTheDocument();
    expect(queryByText('Last name is required')).not.toBeInTheDocument();

    act(() => {
      fireEvent.change(getByRole('textbox', { name: 'First Name' }), { target: { value: '' } });
      fireEvent.change(getByRole('textbox', { name: 'Last Name' }), { target: { value: '' } });
      fireEvent.click(getByText('Add Learner'));
    });

    expect(await findByText('First name is required')).toBeInTheDocument();
    expect(await findByText('Last name is required')).toBeInTheDocument();
    expect(await findByText('Grade is required')).toBeInTheDocument();
  });

  it('clears all fields when clicking the clear button', async () => {
    const { getByRole, queryByDisplayValue, queryAllByLabelText } = render(
      <WelcomeFirstLearnerForm thankYouAlert />
    );

    act(() => {
      // fill out form
      fireEvent.change(getByRole('textbox', { name: 'First Name' }), { target: { value: 'John' } });
      fireEvent.change(getByRole('textbox', { name: 'Last Name' }), { target: { value: 'Doe' } });
    });

    // confirm all fields are filled in with the values
    expect(queryByDisplayValue('John')).toBeInTheDocument();
    expect(queryByDisplayValue('Doe')).toBeInTheDocument();

    act(() => {
      // clear all fields
      queryAllByLabelText('clear button').forEach((button) => fireEvent.click(button));
    });

    await waitFor(() => {
      // confirm all fields are unfilled
      expect(queryByDisplayValue('John')).not.toBeInTheDocument();
      expect(queryByDisplayValue('Doe')).not.toBeInTheDocument();
    });
  });
});

describe('WelcomeFirstLearnerForm without user provider', () => {
  mockedWindowLocation();

  beforeAll(() => {
    jest.resetModules();

    mockUseCheckoutCompletionRouting.mockReturnValue({
      enableRoutingEffects: jest.fn(),
    });
    mockUseUserContext.mockReturnValue({
      clientID: 'mock-id',
      user: null,
    } as any);
    mockApiFetch.mockImplementation(() => Promise.resolve({ ok: true }));
  });

  it('submits the form to /vtwa/v5/clients/${clientID}/students', () => {
    const { getByRole, container } = render(<WelcomeFirstLearnerForm thankYouAlert />);

    // fill out form
    getByRole('textbox', { name: 'First Name' }).click();
    fireEvent.change(getByRole('textbox', { name: 'First Name' }), { target: { value: 'John' } });

    getByRole('textbox', { name: 'Last Name' }).click();
    fireEvent.change(getByRole('textbox', { name: 'Last Name' }), { target: { value: 'Doe' } });

    fireEvent.change(container.getElementsByClassName('MuiSelect-nativeInput')[0], {
      target: { value: '1' },
    });

    // submit form
    getByRole('button', { name: 'Add Learner' }).click();

    waitFor(() => {
      expect(mockApiFetch).toHaveBeenCalledWith(
        '/vtwa/v5/clients/mock-id/students',
        expect.objectContaining({
          body: expect.stringContaining('"first_name":"John"'),
          method: 'POST',
        })
      );

      expect(window.location.replace).toHaveBeenCalledWith('/my-learning/profile/select');
    });
  });
});

describe('WelcomeFirstLearnerForm with everything in order to submit except an api error on submittal', () => {
  beforeAll(() => {
    mockUseUserContext.mockReturnValue({
      clientID: 'mock-id',
      user: null,
    } as any);
    mockApiFetch.mockImplementation(
      jest.fn(() => {
        return Promise.reject({ message: 'mock_error' });
      })
    );
    mockUseCheckoutCompletionRouting.mockReturnValue({
      enableRoutingEffects: jest.fn(),
    });
  });

  it('triggers an error message in the UI', async () => {
    const ogError = console.error;
    console.error = jest.fn();
    const { getByText, getByRole, container } = render(<WelcomeFirstLearnerForm thankYouAlert />);

    fireEvent.change(getByRole('textbox', { name: 'First Name' }), { target: { value: 'John' } });
    fireEvent.change(getByRole('textbox', { name: 'Last Name' }), { target: { value: 'Doe' } });
    fireEvent.change(container.getElementsByClassName('MuiSelect-nativeInput')[0], {
      target: { value: '1' },
    });
    fireEvent.click(getByText('Add Learner'));

    await waitFor(() => {
      expect(mockApiFetch).toHaveBeenCalledWith(
        '/vtwa/v5/clients/mock-id/students',
        expect.objectContaining({
          body: JSON.stringify({
            email: '',
            enable_login: true,
            first_name: 'John',
            grade_list_id: '1',
            last_name: 'Doe',
          }),
          method: 'POST',
        })
      );

      expect(getByText('An error has occured during the student creation.')).toBeInTheDocument();
    });

    console.error = ogError;
  });
});

describe('WelcomeFirstLearnerForm submit and I am the only learning for now clicks', () => {
  const mockEnableRoutingEffects = jest.fn();

  beforeAll(() => {
    mockUseUserContext.mockReturnValue({
      clientID: 'mock-id',
      user: null,
    } as any);
    mockApiFetch.mockImplementation(
      jest.fn(() => {
        return Promise.resolve({ ok: true });
      })
    );
    mockUseCheckoutCompletionRouting.mockReturnValue({
      enableRoutingEffects: mockEnableRoutingEffects,
    });
  });

  it('triggers the enableRoutingEffects function on submit click', async () => {
    const { getByText, getByRole, container } = render(<WelcomeFirstLearnerForm thankYouAlert />);

    fireEvent.change(getByRole('textbox', { name: 'First Name' }), { target: { value: 'John' } });
    fireEvent.change(getByRole('textbox', { name: 'Last Name' }), { target: { value: 'Doe' } });
    fireEvent.change(container.getElementsByClassName('MuiSelect-nativeInput')[0], {
      target: { value: '1' },
    });

    act(() => fireEvent.click(getByText('Add Learner')));

    await waitFor(() => {
      expect(mockEnableRoutingEffects).toHaveBeenCalled();
    });
  });

  it('triggers the enableRoutingEffects function on I am the only learner for now click', async () => {
    const { getByText } = render(<WelcomeFirstLearnerForm thankYouAlert />);

    act(() => fireEvent.click(getByText("I'm the only learner for now")));

    await waitFor(() => {
      expect(mockEnableRoutingEffects).toHaveBeenCalled();
    });
  });
});
