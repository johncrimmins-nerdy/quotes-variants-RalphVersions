import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import { render, waitFor } from '@testing-library/react';
import SchedulerForm from './scheduler-form';
import SchedulerBlock, { SchedulerBlockProps } from './scheduler-block';

jest.mock('./scheduler-form', () => {
  return {
    __esModule: true,
    default: jest.fn().mockImplementation(() => <div>Scheduler Form Mock</div>),
  };
});

describe('SchedulerBlock', () => {
  const props: SchedulerBlockProps = {
    heading: buildSimpleStructuredText('Content'),
    description: buildSimpleStructuredText('Description'),
    confirmationText: { content: 'Confirmation' },
    scheduleType: 'consultation' as 'consultation' | 'appointment',
  };

  it('render scheduler block and it the contents', () => {
    const { findByLabelText } = render(<SchedulerBlock {...props} />);

    expect(SchedulerForm).toHaveBeenCalledWith(props, {});

    waitFor(() => {
      expect(findByLabelText('Scheduler Form Mock')).toBeInTheDocument();
    });
  });
});
