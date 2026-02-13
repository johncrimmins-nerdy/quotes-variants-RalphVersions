import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import TrustPilotContentBlock from './trust-pilot-content-block';

describe('TrustPilotContentBlock Component', () => {
  it('renders <TrustPilotContentBlock />', async () => {
    const { getByRole } = render(<TrustPilotContentBlock />);

    expect(getByRole('link', { name: 'Trustpilot' })).toBeInTheDocument();
  });
});
