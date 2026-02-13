import { CallNowBanner } from '@nrdy-marketing-engine/call-now-banner';
import { render } from '@testing-library/react';
import CallNowNavbar from './call-now-navbar';

jest.mock('@nrdy-marketing-engine/call-now-banner', () => ({ CallNowBanner: jest.fn() }));

describe('CallNowNavbar Component', () => {
  it('renders correctly', () => {
    const { container } = render(<CallNowNavbar></CallNowNavbar>);

    expect(CallNowBanner).toHaveBeenCalled();
    expect(container).toMatchSnapshot();
  });
});
