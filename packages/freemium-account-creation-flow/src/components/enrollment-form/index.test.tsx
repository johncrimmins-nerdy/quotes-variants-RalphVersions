import makeEnrollment from '@nrdy-marketing-engine/freemium-account-creation-flow/src/api/make-enrollment';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import EnrollmentForm from '.';
import * as fixtures from '../../../fixtures';

jest.mock('next/navigation');
const mockUseRouter = useRouter as jest.MockedFunction<typeof useRouter>;

jest.mock('@nrdy-marketing-engine/freemium-account-creation-flow/src/api/make-enrollment');
const mockMakeEnrollment = makeEnrollment as jest.MockedFunction<typeof makeEnrollment>;

const client = null;

describe('<EnrollmentForm/>', () => {
  const mockReplace = jest.fn();

  beforeEach(() => {
    mockUseRouter.mockReturnValue({ replace: mockReplace } as any);
  });

  it('renders successfully', async () => {
    render(
      <EnrollmentForm
        client={client}
        enrollment={fixtures.enrollment}
        students={fixtures.students}
      />
    );
    expect(screen.queryAllByText('Test Student').length).toBe(0);
    expect(screen.getByText('Enroll now')).toBeInTheDocument();
  });

  it('renders student picker if user has multiple students', async () => {
    render(
      <EnrollmentForm
        client={client}
        enrollment={fixtures.enrollment}
        students={[
          { ...fixtures.students[0], first_name: 'First', id: '1' },
          { ...fixtures.students[0], first_name: 'Second', id: '2' },
        ]}
      />
    );
    expect(screen.getByText('First Student')).toBeInTheDocument();
    expect(screen.getByText('Enroll now')).toBeInTheDocument();

    await userEvent.click(screen.getByText('First Student'));
    await userEvent.click(await screen.findByText('Second Student'));

    // Test Student is no longer in the list
    await waitFor(() => expect(screen.queryAllByText('Test Student').length).toBe(0));
  });

  it('calls makeEnrollment and redirects when the enroll button is clicked', async () => {
    render(
      <EnrollmentForm
        client={client}
        enrollment={fixtures.enrollment}
        students={fixtures.students}
      />
    );
    await userEvent.click(screen.getByText('Enroll now'));
    await waitFor(() =>
      expect(mockMakeEnrollment).toHaveBeenCalledWith({
        client,
        enrollment: fixtures.enrollment,
        student: fixtures.students[0],
      })
    );

    expect(mockReplace).toHaveBeenCalledWith('/my-learning');
  });

  it('shows an error message if makeEnrollment fails', async () => {
    window['newrelic'] = { noticeError: jest.fn() };

    mockMakeEnrollment.mockRejectedValue(new Error('Test error'));
    render(
      <EnrollmentForm
        client={client}
        enrollment={fixtures.enrollment}
        students={fixtures.students}
      />
    );
    await userEvent.click(screen.getByText('Enroll now'));
    await waitFor(() => expect(mockMakeEnrollment).toHaveBeenCalled());

    expect(
      await screen.findByText('An unexpected error occurred while enrolling your student.')
    ).toBeInTheDocument();
    expect(window['newrelic'].noticeError).toHaveBeenCalledWith(new Error('Test error'));
  });
});
