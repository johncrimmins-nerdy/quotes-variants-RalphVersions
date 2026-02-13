import { render } from '@testing-library/react';
import CartItemFeatures from './cart-item-features';

describe('CartItemFeatures', () => {
  describe('when item has entitlements', () => {
    it('renders the first two entitlements', () => {
      const catalogItem = {
        entitlements: [
          {
            type: 'tutoring_hours',
            configuration: {
              number_of_hours: 1,
            },
            description: '1 hour of tutoring',
            name: '1 hour of tutoring',
          },
          {
            type: 'tutoring_hours',
            configuration: {
              number_of_hours: 2,
            },
            description: '2 hours of tutoring',
            name: '2 hours of tutoring',
          },
          {
            type: 'tutoring_hours',
            configuration: {
              number_of_hours: 3,
            },
            description: '3 hours of tutoring',
            name: '3 hours of tutoring',
          },
        ],
      };
      const { container } = render(<CartItemFeatures item={catalogItem as any} />);
      expect(container).toHaveTextContent('1 hour of tutoring');
      expect(container).toHaveTextContent('2 hours of tutoring');
      expect(container).not.toHaveTextContent('3 hours of tutoring');
    });
  });

  describe('when item has no entitlements', () => {
    it('renders nothing', () => {
      const catalogItem = {
        entitlements: null,
      };
      const { container } = render(<CartItemFeatures item={catalogItem as any} />);

      expect(container).toBeEmptyDOMElement();
    });
  });
});
