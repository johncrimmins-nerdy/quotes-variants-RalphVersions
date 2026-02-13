import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import TrustPilotContainer from './trust-pilot-container';

describe('TrustPilotContainer Component', () => {
  it('<TrustPilotContainer /> with heading', async () => {
    const { getByRole, queryByText } = render(<TrustPilotContainer heading={'Some Heading'} />);

    expect(getByRole('link', { name: 'Trustpilot' })).toBeInTheDocument();
    expect(queryByText('Some Heading')).toBeInTheDocument();
  });

  it('<TrustPilotContainer /> without heading', async () => {
    const { getByRole } = render(<TrustPilotContainer />);

    expect(getByRole('link', { name: 'Trustpilot' })).toBeInTheDocument();
  });
});
