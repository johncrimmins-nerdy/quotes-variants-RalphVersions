import { mockProductionEnv } from '@nrdy-marketing-engine/mock-env';
import { getByText, render } from '@testing-library/react';
import NotImplemented from './not-implemented';

describe('NotImplemented', () => {
  it('renders a placeholder', async () => {
    const { container } = render(<NotImplemented model="missing_component" />);
    expect(getByText(container, '[ missing_component ]')).toBeInTheDocument();
  });

  describe('on production', () => {
    mockProductionEnv();

    it('renders nothing', async () => {
      const { container } = render(<NotImplemented model="missing_component" />);
      expect(container).toBeEmptyDOMElement();
    });
  });
});
