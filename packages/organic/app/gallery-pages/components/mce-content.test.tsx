import { render, screen } from '@testing-library/react';
import MceContent from './mce-content';

describe('<MceContent />', () => {
  it('renders the content when provided', () => {
    const htmlContent = '<p>Test HTML content</p>';
    render(<MceContent content={htmlContent} />);

    expect(screen.getByText('Test HTML content')).toBeInTheDocument();
    expect(screen.getByText('Test HTML content').parentNode).toHaveClass('prose max-w-none');
  });

  it('does not render anything when content is not provided', () => {
    const { container } = render(<MceContent />);

    expect(container.firstChild).toBeNull();
  });
});
