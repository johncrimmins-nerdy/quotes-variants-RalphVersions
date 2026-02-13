import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import { getByText, render } from '@testing-library/react';
import TestimonialContainer from './testimonial-container';

describe('TestimonialContainer', () => {
  it('renders a container-level Testimonial', async () => {
    const { container } = render(
      <TestimonialContainer
        content="A good product"
        footer={buildSimpleStructuredText('Footer')}
        name="Happy"
      />
    );

    expect(container).toMatchSnapshot();
    expect(getByText(container, 'A good product')).toBeInTheDocument();
    expect(getByText(container, '— Happy')).toBeInTheDocument();
    expect(getByText(container, 'Footer')).toBeInTheDocument();
  });
});
