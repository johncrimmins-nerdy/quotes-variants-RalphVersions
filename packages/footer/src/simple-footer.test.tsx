import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import SimpleFooter from './simple-footer';

describe('SimpleFooter Component', () => {
  beforeAll(() => {
    window.scrollTo = jest.fn();
    jest.useFakeTimers();
  });

  it('should render', () => {
    const { container } = render(<SimpleFooter />);
    expect(container).toMatchSnapshot();
  });

  it('clicking disclaimer link shows and hides disclaimer', () => {
    const { container } = render(<SimpleFooter />);
    const text =
      'Names of standardized tests are owned by the trademark holders and are not affiliated with Varsity Tutors LLC.';

    fireEvent.click(screen.getByText('Show Disclaimer'));
    expect(container).toMatchSnapshot();
    expect(screen.getByText(text)).toBeInTheDocument();

    fireEvent.click(screen.getByText('Show Disclaimer'));
    expect(container).toMatchSnapshot();
    expect(screen.getByText(text).parentElement.style.maxHeight).toBe('0px');
  });

  it('scrolls to the bottom of the page when the disclaimer is shown', () => {
    render(<SimpleFooter />);
    const toggleButton = screen.getByText('Show Disclaimer');

    fireEvent.click(toggleButton);
    jest.runAllTimers();

    expect(window.scrollTo).toHaveBeenCalledWith({
      behavior: 'smooth',
      top: document.body.scrollHeight,
    });
  });

  afterAll(() => {
    jest.useRealTimers();
  });
});
