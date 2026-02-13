import addSubject from '@nrdy-marketing-engine/graphql/src/api/add-subject/add-subject';
import fetchSubject from '@nrdy-marketing-engine/organic/app/gallery-pages/helpers/fetch-page-data/fetch-subject';
import { useUserContext } from '@nrdy-marketing-engine/server/src/user/context';
import mockedWindowLocation from '@test/mocks/setups/mocked-window-location';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import fetch from 'jest-fetch-mock';
import * as freemiumFormsLoggers from '../../tracking-utils/freemium-forms-loggers';
import FreemiumAccountForm from './index';

const mockCreateLearner = jest.fn();
jest.mock('./utils/create-learner', () => ({
  createLearner: () => mockCreateLearner(),
}));

const mockCreateAccount = jest.fn();
jest.mock('@nrdy-marketing-engine/server/src/user/user-controller', () => ({
  UserController: jest.fn().mockImplementation(() => ({
    usersMeGet: jest.fn().mockImplementation(() =>
      Promise.resolve({
        entity: {
          client_uuid: '123',
        },
      })
    ),
    createAccount: () => mockCreateAccount(),
  })),
}));

const mockSearchParams = jest.fn();
jest.mock('next/navigation', () => ({
  useSearchParams: () => mockSearchParams(),
  useRouter: () => jest.fn(),
}));

jest.mock('@nrdy-marketing-engine/server/src/user/context');
const mockUseUserContext = useUserContext as jest.MockedFunction<typeof useUserContext>;

jest.mock('@nrdy-marketing-engine/organic/app/gallery-pages/helpers/fetch-page-data/fetch-subject');
const mockFetchSubject = fetchSubject as jest.MockedFunction<typeof fetchSubject>;

jest.mock('@nrdy-marketing-engine/graphql/src/api/add-subject/add-subject');
const mockAddSubject = addSubject as jest.MockedFunction<typeof addSubject>;

jest.mock('../../tracking-utils/freemium-forms-loggers');

async function fillInValidUserValues() {
  fetch.mockResponseOnce('', { status: 404 });

  const email = screen.getByPlaceholderText('Email address');
  const password = screen.getByPlaceholderText('Password');
  const agreeToTerms = screen.getByRole('checkbox');
  const cta = screen.getByText('Continue');

  await userEvent.type(email, 'jest-test12342@varsitytutors.xyz');
  await userEvent.type(password, 'Test1234');
  await userEvent.click(agreeToTerms);
  await act(() => userEvent.click(cta));
}

async function fillInValidLearnerValues(container) {
  const firstName = screen.getByPlaceholderText('First name');
  const lastName = screen.getByPlaceholderText('Last name');
  const grade = container.getElementsByClassName('MuiSelect-nativeInput')[0];
  const cta = screen.getByText('Save profile');

  await userEvent.type(firstName, 'first');
  await userEvent.type(lastName, 'last');
  await act(() => fireEvent.change(grade, { target: { value: '1' } }));
  await act(() => userEvent.click(cta));
}

describe('FreemiumAccountForm', () => {
  mockedWindowLocation({
    replace: jest.fn(),
  });

  beforeAll(() => {
    console.error = jest.fn();
    mockUseUserContext.mockReturnValue({
      contracts: [],
    } as any);
    mockSearchParams.mockReturnValue(new URLSearchParams('?subject=act'));
    mockAddSubject.mockResolvedValue({});
    mockFetchSubject.mockResolvedValue({
      id: 123,
      short_name: 'act',
    } as any);
    mockCreateLearner.mockResolvedValue({
      data: {
        uuid: '123',
      },
    });
  });

  it('renders all fields, text, and ctas successfully', async () => {
    render(<FreemiumAccountForm />);

    expect(screen.getByText('Create account')).toBeInTheDocument();
    expect(
      screen.getByText('All learners on your account will use this email and password for access')
    ).toBeInTheDocument();

    //expect continue button to be present
    expect(screen.getByText('Continue')).toBeInTheDocument();
  });

  describe('it succeeds to submit data to api', () => {
    it('submits data to api', async () => {
      const { container } = render(<FreemiumAccountForm />);

      // first panel
      await fillInValidUserValues();

      // second panel
      await fillInValidLearnerValues(container);

      await waitFor(() => {
        expect(freemiumFormsLoggers.logFieldChange).toHaveBeenCalled();
        expect(window.location.replace).toHaveBeenCalledWith(
          '/my-learning/profile/select?return_to=%2Fmy-learning%2Fsubjects%2Fact%3FaccessType%3D1%26action%3D1'
        );
      });
    });
  });

  describe('redirects', () => {
    it('fails gracefully when adding subject fails', async () => {
      mockAddSubject.mockRejectedValueOnce(new Error('some error'));
      const { container } = render(<FreemiumAccountForm />);

      // first panel
      await fillInValidUserValues();
      // second panel
      await fillInValidLearnerValues(container);
      await waitFor(() => {
        expect(freemiumFormsLoggers.logSubjectAdditionFailure).toHaveBeenCalledWith('act', '123');
        expect(window.location.replace).toHaveBeenCalledWith(
          '/my-learning/profile/select?return_to=%2Fmy-learning'
        );
      });
    });
    it('does the default behavior when theres no subject', async () => {
      mockSearchParams.mockReturnValue(new URLSearchParams('vtintref=something'));
      const { container } = render(<FreemiumAccountForm />);

      // first panel
      await fillInValidUserValues();
      // second panel
      await fillInValidLearnerValues(container);
      await waitFor(() => {
        expect(window.location.replace).toHaveBeenCalledWith(
          '/my-learning/profile/select?return_to=%2Fmy-learning'
        );
      });
    });
    it('correctly uses redirect_to param when present', async () => {
      mockSearchParams.mockReturnValue(
        new URLSearchParams('redirect_to=/membership/enroll/55a3cc8d-c456-47ae-bfdd-8187341093e8')
      );
      const { container } = render(<FreemiumAccountForm />);

      // first panel
      await fillInValidUserValues();

      // second panel
      await fillInValidLearnerValues(container);

      await waitFor(() => {
        expect(freemiumFormsLoggers.logFieldChange).toHaveBeenCalled();
        expect(window.location.replace).toHaveBeenCalledWith(
          '/membership/enroll/55a3cc8d-c456-47ae-bfdd-8187341093e8'
        );
      });
    });
    it('correctly uses upgrade param when present', async () => {
      mockSearchParams.mockReturnValue(new URLSearchParams('upgrade=true'));
      const { container } = render(<FreemiumAccountForm />);

      // first panel
      await fillInValidUserValues();

      // second panel
      await fillInValidLearnerValues(container);

      await waitFor(() => {
        expect(freemiumFormsLoggers.logFieldChange).toHaveBeenCalled();
        expect(window.location.replace).toHaveBeenCalledWith('/memberships/upgrade/now');
      });
    });
    it('correctly uses modality when present and ai-chat', async () => {
      mockSearchParams.mockReturnValue(new URLSearchParams('modality=ai-chat&subject=act'));
      const { container } = render(<FreemiumAccountForm />);

      // first panel
      await fillInValidUserValues();

      // second panel
      await fillInValidLearnerValues(container);

      await waitFor(() => {
        expect(freemiumFormsLoggers.logFieldChange).toHaveBeenCalled();
        expect(window.location.replace).toHaveBeenCalledWith(
          '/my-learning/profile/select?return_to=%2Fmy-learning%2Fsubjects%2Fact%23ai-chat'
        );
        expect(mockAddSubject).toHaveBeenCalled();
      });
    });
    it('correctly adds the subject when subject is present, and also sends to the correct URL', async () => {
      mockSearchParams.mockReturnValue(new URLSearchParams('upgrade=true&subject=act'));
      const { container } = render(<FreemiumAccountForm />);

      // first panel
      await fillInValidUserValues();

      // second panel
      await fillInValidLearnerValues(container);

      await waitFor(() => {
        expect(freemiumFormsLoggers.logFieldChange).toHaveBeenCalled();
        expect(window.location.replace).toHaveBeenCalledWith('/memberships/upgrade/now');
        expect(mockAddSubject).toHaveBeenCalled();
      });
    });
  });

  describe('it fails to submit data to api on student creation', () => {
    window['newrelic'] = { noticeError: jest.fn() };

    beforeAll(() => {
      mockCreateAccount.mockRejectedValue(new Error('Failed to create user'));
    });

    it('fails to submit data to api', async () => {
      const { container } = render(<FreemiumAccountForm />);

      // first panel
      await fillInValidUserValues();

      // second panel
      await fillInValidLearnerValues(container);

      await waitFor(() => {
        expect(window['newrelic'].noticeError).toHaveBeenCalledWith(
          new Error('Failed to create user')
        );
        expect(freemiumFormsLoggers.logFormSubmitFailure).toHaveBeenCalledWith(
          'freemium-account-creation',
          'Failed to create user'
        );
      });
    });
  });

  describe('it fails to submit data to api on learner creation', () => {
    beforeAll(() => {
      mockCreateAccount.mockResolvedValue({});
      mockCreateLearner.mockRejectedValue(new Error('Failed to create learner'));
    });

    it('fails gracefully and correctly redirects', async () => {
      const { container } = render(<FreemiumAccountForm />);

      // first panel
      await fillInValidUserValues();

      // second panel
      await fillInValidLearnerValues(container);

      await waitFor(() => {
        expect(window['newrelic'].noticeError).toHaveBeenCalledWith(
          new Error('Failed to create learner')
        );
        expect(freemiumFormsLoggers.logFormSubmitFailure).toHaveBeenCalledWith(
          'create-learner',
          'Failed to create learner'
        );
      });
      expect(window.location.replace).toHaveBeenCalledWith(
        '/my-learning/profile/select?return_to=%2Fmy-learning'
      );
    });
  });

  describe('failing because of existing email address', () => {
    beforeAll(() => {
      mockCreateAccount.mockResolvedValue({});
      mockCreateLearner.mockRejectedValue(
        new Error('Your email address is already associated with an existing account')
      );
    });

    it('does not notify new relic', async () => {
      const { container } = render(<FreemiumAccountForm />);

      // first panel
      await fillInValidUserValues();

      // second panel
      await fillInValidLearnerValues(container);

      await waitFor(() => {
        expect(freemiumFormsLoggers.logFormSubmitFailure).toHaveBeenCalledWith(
          'create-learner',
          'Your email address is already associated with an existing account'
        );
      });

      expect(window['newrelic'].noticeError).not.toHaveBeenCalled();
    });
  });
});
