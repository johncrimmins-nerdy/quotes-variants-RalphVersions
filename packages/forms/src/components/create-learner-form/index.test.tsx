import { useUserContext } from '@nrdy-marketing-engine/server/src/user/context';
import mockWindowLocation from '@test/mocks/setups/mocked-window-location';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvents from '@testing-library/user-event';
import useCreateLearner from './hooks/use-create-learner';
import CreateLearnerForm from './index';

jest.mock('@nrdy-marketing-engine/server/src/user/context');
const mockUseUserContext = useUserContext as jest.MockedFunction<typeof useUserContext>;

jest.mock('./hooks/use-create-learner');
const mockUseCreateLearner = useCreateLearner as jest.MockedFunction<typeof useCreateLearner>;

describe('CreateLearnerForm', () => {
  mockWindowLocation();

  const ogConsoleError = console.error;
  const mockCreateLearnerTrigger = jest.fn(() => Promise.resolve());
  const mockConvertUserAndStore = jest.fn(() => Promise.resolve());

  beforeEach(() => {
    console.error = jest.fn();
    mockUseUserContext.mockReturnValue({
      clientID: null,
      convertUserAndStore: mockConvertUserAndStore,
      user: { id: '123' },
    } as any);
    mockUseCreateLearner.mockReturnValue({
      trigger: mockCreateLearnerTrigger,
    } as any);
  });

  afterEach(() => {
    console.error = ogConsoleError;
  });

  it('renders all fields, text, and ctas successfully', async () => {
    render(<CreateLearnerForm />);

    expect(screen.getByText('Create a learner profile')).toBeInTheDocument();
    expect(screen.getByText('Add additional learners to your account')).toBeInTheDocument();

    //expect continue button to be present
    expect(screen.getByText('Save profile')).toBeInTheDocument();
  });

  it('submits data to api', async () => {
    const { container } = render(<CreateLearnerForm />);
    const user = userEvents.setup();

    const firstName = screen.getByPlaceholderText('First name');
    const lastName = screen.getByPlaceholderText('Last name');
    const grade = container.getElementsByClassName('MuiSelect-nativeInput')[0];

    // fill out form;
    await user.type(firstName, 'first');
    await user.type(lastName, 'last');

    await act(() => fireEvent.change(grade, { target: { value: '1' } }));
    await user.click(await screen.findByText('Save profile'));

    await waitFor(() => {
      expect(mockCreateLearnerTrigger).toHaveBeenCalledWith({
        first_name: 'first',
        grade_list_id: '1',
        last_name: 'last',
      });
      expect(window.location.replace).toHaveBeenCalledWith('/my-learning');
    });
  });
});
