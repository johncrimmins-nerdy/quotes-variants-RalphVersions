import { fireEvent, render, waitFor } from '@testing-library/react';
import CallNowFooterBanner from './call-now-footer-banner';

describe('CallNowFooterBanner Component', () => {
  it('Will render', async () => {
    const { container } = render(<CallNowFooterBanner />);
    expect(container).toBeDefined();
  });
});

describe('Phone number', () => {
  it('Displays a formatted phone number with the default value', async () => {
    const { getByText } = render(<CallNowFooterBanner />);
    expect(getByText('(888) 888-0446')).toBeInTheDocument();
  });

  it('Takes any phone number and displays it formatted', async () => {
    const { getByText } = render(<CallNowFooterBanner phoneNumber="5551234567" />);
    expect(getByText('(555) 123-4567')).toBeInTheDocument();
  });

  it('anchor defined as tel action', async () => {
    const { getByText } = render(<CallNowFooterBanner phoneNumber="5551234567" />);
    expect(getByText('(555) 123-4567')).toHaveAttribute('href', 'tel:+15551234567');
  });
});

describe('View your quote button', () => {
  window.scrollTo = jest.fn();

  it('scrolls to the top of the page when clicked', async () => {
    const { getByText } = render(<CallNowFooterBanner />);

    fireEvent.click(getByText('View your quote'));
    await waitFor(() => expect(window.scrollTo).toBeCalled());
  });
});
