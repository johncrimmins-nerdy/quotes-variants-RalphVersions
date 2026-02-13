import { fireEvent, render, waitFor } from '@testing-library/react';
import CallNowBanner from './call-now-banner';

jest.mock('@nrdy-marketing-engine/use-media-query', () => ({
  useMediaQuery: jest.fn().mockReturnValue([true, jest.fn()]),
}));

describe('CallNowBanner Component', () => {
  it('Will render', async () => {
    const { container } = render(<CallNowBanner />);
    expect(container).toMatchSnapshot();
  });

  it('Gets certain classes when sticky is true', async () => {
    const { container } = render(<CallNowBanner />);
    expect(container.firstChild).toHaveClass('sticky');
  });

  it('Has the Get Started and Call now buttons', async () => {
    const { getByText } = render(<CallNowBanner />);
    expect(getByText('Get Started')).toBeInTheDocument();
    expect(getByText('Call now')).toBeInTheDocument();
  });

  it('can scroll to a target', () => {
    const { getByText } = render(
      <>
        <CallNowBanner target="test" />
        <div id="test" />
      </>
    );
    const el = document.getElementById('test');

    // allow us to mock the scrollIntoView method
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
      configurable: true,
      value: jest.fn(),
    });

    fireEvent.click(getByText('Get Started'));
    expect(el.scrollIntoView).toBeCalledTimes(1);
  });
});

describe('<CallNowBanner sticky={false}  /> non-sticky', () => {
  const { container } = render(<CallNowBanner sticky={false} />);

  it('Does not apply sticky styles if sticky is false', async () => {
    expect(container).not.toHaveClass('sticky');
  });

  it('Still renders even if sticky is false', async () => {
    expect(container).toMatchSnapshot();
  });
});

describe('Phone number formatting', () => {
  it('Displays a formatted phone number with the default value', async () => {
    const { getByText } = render(<CallNowBanner />);
    expect(getByText('(888) 888-0446')).toBeInTheDocument();
  });

  it('Takes any phone number and displays it formatted ', async () => {
    const { getByText } = render(<CallNowBanner phoneNumber="5551234567" />);
    expect(getByText('(555) 123-4567')).toBeInTheDocument();
  });
});

describe('Get started button', () => {
  window.scrollTo = jest.fn();

  it('scrolls to the top of the page when clicked', async () => {
    const { getByText } = render(<CallNowBanner />);

    fireEvent.click(getByText('Get Started'));
    await waitFor(() => expect(window.scrollTo).toBeCalled());
  });
});
