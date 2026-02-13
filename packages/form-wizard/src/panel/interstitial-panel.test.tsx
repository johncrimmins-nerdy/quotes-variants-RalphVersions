import { act, render } from '@testing-library/react';
import InterstitialPanel from './interstitial-panel';

jest.useFakeTimers();

const defaultProps: React.ComponentProps<typeof InterstitialPanel> = {
  _modelApiKey: 'panel_interstitial',
  heading: 'Test Heading',
  image: {
    alt: 'Test Image',
    url: 'https://www.example.com/path/to/image.jpg',
    width: 100,
    height: 200,
  },
  delay: 3,
  backButton: [] as any,
  continueButton: {},
  headline: 'Who needs help?',
  content: 'Tell us',
  explainer: '',
  informationalContent: null,
  stepName: 'who_needs_help',
  onInput: jest.fn(),
  onBack: jest.fn(),
  onNext: jest.fn(),
  formData: {},
  validationErrors: {},
};

describe('InterstitialPanel', () => {
  it('renders correctly', () => {
    const { getByText, getByAltText } = render(<InterstitialPanel {...defaultProps} />);
    expect(getByText('Test Heading')).toBeInTheDocument();
    expect(getByAltText('Test Image')).toBeInTheDocument();
  });

  it('calls onNext after the delay', () => {
    render(<InterstitialPanel {...defaultProps} />);
    expect(defaultProps.onNext).not.toHaveBeenCalled();

    act(() => {
      jest.advanceTimersByTime(defaultProps.delay * 1000);
    });

    expect(defaultProps.onNext).toHaveBeenCalled();
  });

  it('clears timer on unmount', () => {
    const { unmount } = render(<InterstitialPanel {...defaultProps} />);

    unmount();

    act(() => {
      jest.advanceTimersByTime(defaultProps.delay * 1000);
    });

    expect(defaultProps.onNext).not.toHaveBeenCalled();
  });
});
