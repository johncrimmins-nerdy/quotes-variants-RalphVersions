import { render } from '@testing-library/react';
import Page from './page';

jest.mock('@nrdy-marketing-engine/cart/src/cart', () => 'vt-cart');
jest.mock('@nrdy-marketing-engine/cart/src/cart-context', () => 'vt-cart-context');
jest.mock('@nrdy-marketing-engine/server/src/user/context', () => ({
  UserProvider: 'vt-user-provider',
}));

jest.mock('../../helpers/user-context-fetch', () => {
  return jest.fn().mockImplementation(() => {
    return {
      userContext: Promise.resolve({}),
    };
  });
});

describe('Page', () => {
  it('renders', async () => {
    render(<Page />);
    expect(document.querySelector('vt-cart')).toBeInTheDocument();
  });
});
