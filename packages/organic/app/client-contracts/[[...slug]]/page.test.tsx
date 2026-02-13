import { getContractsAuthHandler } from '@nrdy-marketing-engine/cart/src/api/user/contracts/get-contracts-auth-handler';
import { render } from '@testing-library/react';
import { RequestCookies } from 'next/dist/compiled/@edge-runtime/cookies';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import Page from './page';
const userContracts = [
  {
    body: 'Varsity Tutors LLC Terms of Customer Account Use',
    contract_type: 'tou',
    uuid: 'd0456e3c-285c',
  },
  { body: 'Varsity Tutors LLC Electronic consent', contract_type: 'ecom' },
];

jest.mock('@nrdy-marketing-engine/cart/src/api/user/contracts/get-contracts-auth-handler');
const mockGetContractsAuthHandler = getContractsAuthHandler as jest.MockedFunction<
  typeof getContractsAuthHandler
>;

jest.mock('next/navigation');

jest.mock('next/headers', () => ({
  cookies: jest.fn(() => new RequestCookies(new Headers())),
  headers: jest.fn(() => new Headers()),
}));
const mockHeaders = headers as jest.Mock;
const mockCookies = cookies as jest.Mock;

jest.mock('@nrdy-marketing-engine/auth/src/token-service', () => ({
  getToken: jest.fn(() => ({ access_token: '123' })),
}));

describe('<Page />', () => {
  beforeEach(() => {
    mockCookies.mockReturnValue(
      new RequestCookies(new Headers({ cookie: 'vt_authentication_token=123' }))
    );
  });

  it('fetches the contracts ', async () => {
    mockHeaders.mockReturnValue(new Headers({ 'x-nme-path': '/contracts/12345/12312' }));
    mockGetContractsAuthHandler.mockReturnValue(Promise.resolve(userContracts as any));
    render(await Page());
    expect(mockGetContractsAuthHandler).toHaveBeenCalledWith({ clientUuid: '12345' });
  });

  it('redirect to homepage if both contracts missing', async () => {
    mockHeaders.mockReturnValue(new Headers({ 'x-nme-path': '/contracts/12345/12312' }));
    mockGetContractsAuthHandler.mockReturnValue(Promise.resolve(null));
    render(await Page());
    expect(redirect).toHaveBeenCalledWith('/');
  });

  it('redirect to homepage if slug doesnt match either contract', async () => {
    mockHeaders.mockReturnValue(new Headers({ 'x-nme-path': '/contracts/12345/1234' }));
    mockGetContractsAuthHandler.mockReturnValue(Promise.resolve(userContracts as any));
    render(await Page());
    expect(redirect).toHaveBeenCalledWith('/');
  });

  it('displays a contract', async () => {
    mockHeaders.mockReturnValue(new Headers({ 'x-nme-path': '/contracts/12345/d0456e3c-285c' }));
    mockGetContractsAuthHandler.mockReturnValue(Promise.resolve(userContracts as any));
    const { getByText } = render(await Page());

    expect(getByText('Varsity Tutors LLC Terms of Customer Account Use')).toBeInTheDocument();
  });
});
