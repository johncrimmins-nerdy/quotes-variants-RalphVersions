import { render, screen } from '@testing-library/react';
import { AgreeToTermsLabel } from './agree-to-terms';

describe('AgreeToTerms Component', () => {
  describe('AgreeToTermsLabel Component', () => {
    const contracts = [
      { contract_type: 'tou', uuid: '1234' },
      { contract_type: 'ecom_consent', uuid: '5678' },
    ] as any;

    it('renders both contracts for a new user', () => {
      render(<AgreeToTermsLabel contracts={contracts} />);
      expect(
        screen.getByText((content, element) => {
          return content.startsWith('I agree to the');
        })
      ).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /Electronic Consent/ })).toBeInTheDocument();
      expect(
        screen.getByRole('link', { name: /Terms of Customer Account Use/ })
      ).toBeInTheDocument();
    });
    it('renders only TOS if something is wrong with contracts', () => {
      render(<AgreeToTermsLabel contracts={undefined} />);
      expect(screen.getByText('I agree to the')).toBeInTheDocument();
      expect(screen.getByText('Terms of Service')).toBeInTheDocument();
    });
  });
});
