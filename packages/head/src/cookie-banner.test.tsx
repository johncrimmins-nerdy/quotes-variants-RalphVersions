import { render } from '@testing-library/react';
import CookieBanner from './cookie-banner';

describe('<CookieBanner />', () => {
  it('should render', () => {
    render(<CookieBanner />);
    expect(document.body.querySelector('#one-trust-fn')).toBeInTheDocument();
  });
});
