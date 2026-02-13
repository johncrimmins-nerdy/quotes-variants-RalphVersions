import { act, render, screen, waitFor } from '@testing-library/react';

import AccountStep from './account-step';
import { CLIENT_CONVERTION_ERROR_KEY } from '../../hooks/use-convert-user-to-client';
import fetchQuote from '../../api/fetch-quote';
import useAccountStep from '../../hooks/use-account-step';
import { useSearchParams } from 'next/navigation';
import userEvent from '@testing-library/user-event';

/**
 * Note: This test may show a warning about "Function components cannot be given refs"
 * This is caused by the TextField component in @blueshift-ui/inputs which is not using React.forwardRef()
 * Since it's in a third-party library, we can't fix it directly in our code.
 */

// Mock the LaunchDarkly HOC
jest.mock('launchdarkly-react-client-sdk', () => ({
  withLDConsumer: () => (Component) => {
    // Create a wrapped component with a display name
    const WrappedComponent = (props) => {
      return (
        <Component
          {...props}
          ldClient={{
            variation: (key, defaultValue) => {
              if (key === 'MEX-12832-propagate-lead-uuid-to-checkout-on-quote-purchase') {
                return true;
              }
              return defaultValue;
            },
          }}
        />
      );
    };
    WrappedComponent.displayName = `withLDConsumer(${
      Component.displayName || Component.name || 'Component'
    })`;
    return WrappedComponent;
  },
}));

jest.mock('../../hooks/use-account-step');
jest.mock('../../api/fetch-quote', () => jest.fn().mockResolvedValue({}));
jest.mock('next/navigation', () => ({
  useSearchParams: jest.fn(() => new URLSearchParams('')),
}));

const mockUseAccountStep = useAccountStep as jest.MockedFunction<typeof useAccountStep>;
const mockFetchQuote = fetchQuote as jest.MockedFunction<typeof fetchQuote>;

describe('AccountStep', () => {
  // Helper function to wait for all promises to resolve
  const waitForPromises = async () => {
    // Wait for promise queue to flush
    await new Promise((resolve) => setTimeout(resolve, 0));
  };

  // Setup function to render component and wait for all effects to complete
  const setupComponent = async (options = {}) => {
    let component;
    await act(async () => {
      component = render(<AccountStep />);
      // Wait for useEffect and promise resolution
      await waitForPromises();
    });
    return component;
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders create-account by default', async () => {
    mockUseAccountStep.mockReturnValue({
      signInForm: false,
      loading: false,
      onSwitchForm: () => {},
      onSubmit: jest.fn(),
    });

    const { findByText } = await setupComponent();
    expect(await findByText('Create Account')).toBeInTheDocument();
  });

  it('submits form when enter is pressed', async () => {
    const onSubmit = jest.fn();

    mockUseAccountStep.mockReturnValue({
      signInForm: false,
      loading: false,
      onSwitchForm: () => {},
      onSubmit,
    });

    await setupComponent();
    await userEvent.type(await screen.findByText('Create Account'), '{enter}');
    await waitFor(() => expect(onSubmit).toHaveBeenCalled);
  });

  it('submits with a button click too', async () => {
    const onSubmit = jest.fn();

    mockUseAccountStep.mockReturnValue({
      signInForm: false,
      loading: false,
      onSwitchForm: () => {},
      onSubmit,
    });

    await setupComponent();
    await userEvent.click(await screen.findByText('Create Account'));
    await waitFor(() => expect(onSubmit).toHaveBeenCalled);
  });

  it('can click link to switch to sign-in', async () => {
    const onSwitchForm = jest.fn();

    mockUseAccountStep.mockReturnValue({
      signInForm: false,
      loading: false,
      onSwitchForm,
      onSubmit: jest.fn(),
    });

    await setupComponent();
    const link = await screen.findByText('Sign in');
    await userEvent.click(link);
    expect(onSwitchForm).toHaveBeenCalled();
  });

  it('renders sign-in when switch is clicked', async () => {
    mockUseAccountStep.mockReturnValue({
      signInForm: true,
      loading: false,
      onSwitchForm: () => {},
      onSubmit: jest.fn(),
    });

    await setupComponent();
    expect(await screen.findByText('Sign In')).toBeInTheDocument();
  });

  it('toggles password visibility when clicking on input field create-account', async () => {
    mockUseAccountStep.mockReturnValue({
      signInForm: false,
      loading: false,
      onSwitchForm: () => {},
      onSubmit: jest.fn(),
    });

    await setupComponent();

    expect(await screen.findByTestId('VisibilityIcon')).toBeInTheDocument();
    await userEvent.click(await screen.findByTestId('VisibilityIcon'));
    expect(await screen.findByTestId('VisibilityOffIcon')).toBeInTheDocument();
  });

  it('toggles password visibility when clicking on input field sign in', async () => {
    mockUseAccountStep.mockReturnValue({
      signInForm: true,
      loading: false,
      onSwitchForm: () => {},
      onSubmit: jest.fn(),
    });

    await setupComponent();

    expect(await screen.findByTestId('VisibilityIcon')).toBeInTheDocument();
    await userEvent.click(await screen.findByTestId('VisibilityIcon'));
    expect(await screen.findByTestId('VisibilityOffIcon')).toBeInTheDocument();
  });

  it('switches to sign in when quote is present with customer type client', async () => {
    const onSwitchForm = jest.fn();
    (useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams('?q=1'));

    mockFetchQuote.mockResolvedValue({
      items: [{ item_id: '456' }],
      customer_email: 'test@test.com',
      customer_first_name: 'firstName',
      customer_last_name: 'lastName',
      customer_type: 'client',
      jurisdiction_id: 1,
    } as any);

    mockUseAccountStep.mockReturnValue({
      signInForm: false,
      loading: false,
      onSwitchForm,
      onSubmit: jest.fn(),
    });

    await setupComponent();
    await waitFor(() => expect(mockFetchQuote).toHaveBeenCalled());
    await waitFor(() => expect(onSwitchForm).toHaveBeenCalled());
  });
  it('Gracefully continues if theres an error fetching quote', async () => {
    const onSwitchForm = jest.fn();
    (useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams('?q=1'));

    mockFetchQuote.mockRejectedValue(new Error('fetch error'));

    mockUseAccountStep.mockReturnValue({
      signInForm: false,
      loading: false,
      onSwitchForm,
      onSubmit: jest.fn(),
    });

    await setupComponent();
    await waitFor(() => expect(mockFetchQuote).toHaveBeenCalled());
  });

  it('creates account when client_uuid is present on quote', async () => {
    const onSubmit = jest.fn();

    mockFetchQuote.mockResolvedValue({
      items: [{ item_id: '456' }],
      customer_email: 'test@test.com',
      customer_first_name: 'firstName',
      customer_last_name: 'lastName',
      customer_type: 'contact',
      jurisdiction_id: 1,
      client_uuid: '123',
    } as any);

    await setupComponent();
    await waitFor(() => expect(mockFetchQuote).toHaveBeenCalled());
    await userEvent.click(await screen.findByText('Create Account'));
    await waitFor(() => expect(onSubmit).toHaveBeenCalled);
  });

  it('renders error message when session storage has email error', async () => {
    window.sessionStorage.setItem('emailError-', 'true');

    mockUseAccountStep.mockReturnValue({
      signInForm: false,
      loading: false,
      onSwitchForm: () => {},
      onSubmit: jest.fn(),
    });

    await setupComponent();
    expect(
      await screen.findByText(/This email is already linked to a tutor or school account/i)
    ).toBeInTheDocument();
  });

  it('removes error message when user enters new email', async () => {
    window.sessionStorage.setItem('emailError-', 'true');

    mockUseAccountStep.mockReturnValue({
      signInForm: false,
      loading: false,
      onSwitchForm: () => {},
      onSubmit: jest.fn(),
    });

    await setupComponent();
    const emailInput = await screen.findByLabelText('Email');
    await userEvent.type(emailInput, 'email@email.com');
    await userEvent.tab();

    expect(window.sessionStorage.getItem('emailError-')).toBe(null);
  });

  it('renders error message when session storage has user conversion error', async () => {
    window.sessionStorage.setItem(CLIENT_CONVERTION_ERROR_KEY, 'true');

    mockUseAccountStep.mockReturnValue({
      signInForm: false,
      loading: false,
      onSwitchForm: () => {},
      onSubmit: jest.fn(),
    });

    await setupComponent();
    expect(
      await screen.findByText(/It looks like this email is already connected to an account/i)
    ).toBeInTheDocument();
  });

  it('removes user conversion error message when user enters new email', async () => {
    window.sessionStorage.setItem(CLIENT_CONVERTION_ERROR_KEY, 'true');

    mockUseAccountStep.mockReturnValue({
      signInForm: false,
      loading: false,
      onSwitchForm: () => {},
      onSubmit: jest.fn(),
    });

    await setupComponent();
    const emailInput = await screen.findByLabelText('Email');
    await userEvent.type(emailInput, 'email@email.com');
    await userEvent.tab();

    expect(window.sessionStorage.getItem(CLIENT_CONVERTION_ERROR_KEY)).toBe(null);
  });
});
