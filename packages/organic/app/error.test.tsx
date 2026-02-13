import { render } from '@testing-library/react';
import ErrorPage from './error';

describe('<ErrorPage />', () => {
  it('renders error page', async () => {
    const error = new Error('test');
    const { container } = render(<ErrorPage error={error} />);
    expect(container).toMatchSnapshot();
  });

  it('logs to newrelic', async () => {
    const newrelic = { noticeError: jest.fn() };
    Object.defineProperty(window, 'newrelic', {
      value: newrelic,
      writable: true,
    });

    const error = new Error('test');
    render(<ErrorPage error={error} />);
    expect(newrelic.noticeError).toHaveBeenCalledWith(error);
  });
});
