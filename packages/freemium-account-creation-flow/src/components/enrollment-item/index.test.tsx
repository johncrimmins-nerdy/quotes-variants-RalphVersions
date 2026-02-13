import * as fixtures from '@nrdy-marketing-engine/freemium-account-creation-flow/fixtures';
import { render, screen } from '@testing-library/react';
import EnrollmentItem from '.';

describe('EnrollmentItem', () => {
  it('renders successfully after fetching item', async () => {
    render(<EnrollmentItem enrollment={fixtures.enrollment} />);
    expect(screen.getByText('Test Enrollment')).toBeInTheDocument();
    expect(screen.getByText(/January 1st, 2030/)).toBeInTheDocument();
  });

  it('can render an item with minimal content', async () => {
    const enrollment: any = {
      grade_range: 'K-12',
      name: 'Test Enrollment',
    };

    render(<EnrollmentItem enrollment={enrollment} />);
    expect(screen.getByText('Test Enrollment')).toBeInTheDocument();
  });
});
