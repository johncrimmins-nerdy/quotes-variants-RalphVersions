import { fireEvent, queryByText, render } from '@testing-library/react';
import BackButton from './back-button';

describe('BackButton', () => {
  it('renders a clickable back button', async () => {
    const callback = jest.fn();
    const { container } = render(<BackButton onClick={callback} />);
    expect(container).toMatchSnapshot();

    fireEvent.click(queryByText(container, 'Back'));
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('can override the text', async () => {
    const callback = jest.fn();
    const { container } = render(<BackButton onClick={callback} text="Return" />);
    expect(queryByText(container, 'Back')).toBeFalsy();
    expect(queryByText(container, 'Return')).toBeTruthy();
  });
});
