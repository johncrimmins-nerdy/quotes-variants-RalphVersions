import { render } from '@testing-library/react';
import Newrelic from './newrelic';

describe('BrowserTimingHeader', () => {
  it('adds a script', async () => {
    render(<Newrelic browserTimingHeader="test" />);
    expect(document.querySelector('script')).not.toBeNull();
  });
});
