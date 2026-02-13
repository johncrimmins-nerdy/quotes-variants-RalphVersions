import { mockProductionEnv } from '@nrdy-marketing-engine/mock-env';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import NspComponent from './nsp-component';

describe('NspComponent', () => {
  describe('on development', () => {
    it('renders unsupported model as header', async () => {
      const { container } = render(<NspComponent _modelApiKey="mock_model_api_key" />);
      expect(container.firstChild).toMatchSnapshot();
      expect(screen.getByText('[ mock_model_api_key ]')).toBeVisible();
    });
  });

  describe('on production', () => {
    mockProductionEnv();

    it('does not render unsupported blocks', async () => {
      const { container } = render(<NspComponent _modelApiKey="mock_model_api_key" />);
      expect(container.firstChild).toMatchSnapshot();
      expect(container.querySelectorAll('h1').length).toEqual(0);
      expect(() => screen.getByText('[ mock_model_api_key ]')).toThrow();
    });
  });
});
