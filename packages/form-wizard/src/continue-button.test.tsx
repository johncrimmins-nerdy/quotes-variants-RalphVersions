import { fireEvent, queryByText, render } from '@testing-library/react';
import ContinueButton from './continue-button';

describe('ContinueButton', () => {
  it('renders a clickable continue button', async () => {
    const callback = jest.fn();
    const { container } = render(<ContinueButton onClick={callback} />);
    expect(container).toMatchSnapshot();

    fireEvent.click(queryByText(container, 'Continue'));
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('can override the text', async () => {
    const callback = jest.fn();
    const { container } = render(<ContinueButton onClick={callback} text="Submit form" />);
    expect(queryByText(container, 'Continue')).toBeFalsy();
    expect(queryByText(container, 'Submit form')).toBeTruthy();
  });
});
