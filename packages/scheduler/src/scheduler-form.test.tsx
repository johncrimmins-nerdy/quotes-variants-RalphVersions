import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import { fireEvent, queryHelpers, render, waitFor } from '@testing-library/react';
import SchedulerForm from './scheduler-form';

window.HTMLElement.prototype.scrollIntoView = function () {};

jest.mock('./fetch-todos-timeslots', () => ({
  __esModule: true,
  default: jest.fn().mockImplementation(async () => [
    {
      timeslot: '2021-04-04T12:00:00.000Z',
    },
    {
      timeslot: '2021-04-04T12:30:00.000Z',
    },
    {
      timeslot: '2021-04-04T12:00:00.000Z',
    },
    {
      timeslot: '2021-04-05T12:00:00.000Z',
    },
    {
      timeslot: '2021-04-06T12:00:00.000Z',
    },
    {
      timeslot: '2021-04-06T12:30:00.000Z',
    },
  ]),
}));

jest.mock('./patch-contact-request', () => ({
  __esModule: true,
  default: jest.fn().mockImplementation(async () => 'mock'),
}));

// test that the form renders
describe('SchedulerForm', () => {
  const props = {
    heading: buildSimpleStructuredText('Content'),
    description: buildSimpleStructuredText('Description'),
    confirmationText: [{ content: 'Confirmation' }],
    scheduleType: 'consultation' as 'consultation' | 'appointment',
  };

  it('renders the form with initial dates', async () => {
    const { getByText } = render(<SchedulerForm {...props} />);

    await waitFor(() => {
      expect(getByText('Content')).toBeInTheDocument();
      expect(getByText('Description')).toBeInTheDocument();
      expect(getByText('Tue Apr 6')).toBeInTheDocument();
      expect(getByText('Sun Apr 4')).toBeInTheDocument();
      expect(getByText('Mon Apr 5')).toBeInTheDocument();
    });
  });

  it('renders timeslot time buttons after one of the dates have been clicked', async () => {
    const { queryByText, getByText, container } = render(<SchedulerForm {...props} />);

    expect(queryByText('9:00am')).not.toBeInTheDocument();

    await waitFor(() => {
      fireEvent.click(getByText('Tue Apr 6'));
      expect(
        queryHelpers.queryByAttribute('data-value', container, '2021-04-06T12:00:00.000Z')
      ).toBeInTheDocument();
      expect(
        queryHelpers.queryByAttribute('data-value', container, '2021-04-06T12:30:00.000Z')
      ).toBeInTheDocument();
    });
  });

  it('render the confirm button after a timeslot has been selected', async () => {
    const { getByText, queryByText, container } = render(<SchedulerForm {...props} />);

    expect(queryByText('Confirm')).not.toBeInTheDocument();
    await waitFor(() => {
      fireEvent.click(getByText('Tue Apr 6'));
      fireEvent.click(
        queryHelpers.queryByAttribute('data-value', container, '2021-04-06T12:00:00.000Z')
      );
      expect(queryByText('Confirm')).toBeInTheDocument();
    });
  });

  it('renders the ToS view when the confirm button is clicked & call details', async () => {
    const { getByText, container } = render(<SchedulerForm {...props} />);

    await waitFor(() => {
      fireEvent.click(getByText('Tue Apr 6'));
      fireEvent.click(
        queryHelpers.queryByAttribute('data-value', container, '2021-04-06T12:00:00.000Z')
      );
    });

    fireEvent.click(getByText('Confirm'));

    await waitFor(() => {
      expect(getByText('I agree to the')).toBeInTheDocument();
      expect(getByText('Terms of Use')).toBeInTheDocument();
      expect(getByText('Call Details')).toBeInTheDocument();
      expect(getByText('Tuesday, April 6, 2021')).toBeInTheDocument();
    });
  });

  it('render the ToS text red if the checkbox is not checked and you click on the CTA', async () => {
    const { getByText, getByTestId, container } = render(<SchedulerForm {...props} />);

    await waitFor(() => {
      fireEvent.click(getByText('Tue Apr 6'));
      fireEvent.click(
        queryHelpers.queryByAttribute('data-value', container, '2021-04-06T12:00:00.000Z')
      );
    });

    fireEvent.click(getByText('Confirm'));

    expect(getByTestId('tos-checkbox')).not.toHaveClass('text-red-600');

    fireEvent.click(getByText('Schedule Event'));

    await waitFor(() => {
      expect(getByTestId('tos-checkbox')).toHaveClass('text-red-600');
    });
  });

  it('renders the confirmation content after you click the ToS checkbox and Schedule Event button', async () => {
    const { getByText, getByRole, container } = render(<SchedulerForm {...props} />);

    await waitFor(() => {
      fireEvent.click(getByText('Tue Apr 6'));
      fireEvent.click(
        queryHelpers.queryByAttribute('data-value', container, '2021-04-06T12:00:00.000Z')
      );
    });

    fireEvent.click(getByText('Confirm'));
    fireEvent.click(getByRole('checkbox'));
    fireEvent.click(getByText('Schedule Event'));

    await waitFor(() => {
      expect(getByText('Confirmation')).toBeInTheDocument();
    });
  });
});
