import AccountFormValues from '@nrdy-marketing-engine/forms/@types/account-form-values';
import LearnerPanel from '@nrdy-marketing-engine/forms/@types/learner-panel';
import { act, render, renderHook, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useForm } from 'react-hook-form';
import CreateFreemiumAccountPanel from '.';
import useValidateEmail from './hooks/use-validate-email';

jest.mock('./hooks/use-validate-email', () => jest.fn(() => ({})));
const mockUseValidateEmail = useValidateEmail as jest.MockedFunction<typeof useValidateEmail>;

/** Use react-hook-form to generate a mock Control */
const mockControl = () =>
  renderHook(() =>
    useForm<AccountFormValues>({
      defaultValues: {
        agreeToTerms: false,
        email: '',
        first_name: '',
        last_name: '',
        password: '',
      },
    })
  ).result.current.control;

const renderAccountPanel = (args: Partial<LearnerPanel<AccountFormValues>> = {}) => {
  const props: LearnerPanel<AccountFormValues> = {
    control: mockControl(),
    formState: { errors: {}, isValid: true } as any,
    loading: false,
    ...args,
  };

  return render(<CreateFreemiumAccountPanel {...props} />);
};

const fillInForm = async () => {
  const email = screen.getByPlaceholderText('Email address');
  const password = screen.getByPlaceholderText('Password');
  const agreeToTerms = screen.getByRole('checkbox');
  const cta = screen.getByRole('button', { name: 'Continue' });

  await userEvent.type(email, 'jest-test12342@varsitytutors.xyz');
  await userEvent.type(password, 'Test1234');
  await userEvent.click(agreeToTerms);
  await act(() => userEvent.click(cta));
};

describe('<CreateFreemiumAccountPanel />', () => {
  it('renders all fields, text, and ctas successfully', async () => {
    await renderAccountPanel();

    expect(screen.getByText('Create account')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Continue' })).toBeInTheDocument();
  });

  describe('when user clicks on Create account button', () => {
    it('calls validateEmail then submits form', async () => {
      const validateEmail = jest.fn().mockResolvedValue(true);
      mockUseValidateEmail.mockReturnValue({ loading: false, validateEmail });

      const onSubmit = jest.fn();
      await renderAccountPanel({ onSubmit });
      await fillInForm();

      expect(validateEmail).toHaveBeenCalledTimes(1);
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    it('does not submit form if validateEmail fails', async () => {
      const validateEmail = jest.fn().mockResolvedValue(false);
      mockUseValidateEmail.mockReturnValue({ loading: false, validateEmail });

      const onSubmit = jest.fn();
      await renderAccountPanel({ onSubmit });
      await fillInForm();

      expect(validateEmail).toHaveBeenCalledTimes(1);
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });
});
