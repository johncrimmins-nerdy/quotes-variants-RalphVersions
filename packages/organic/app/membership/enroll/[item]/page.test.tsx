import * as fixtures from '@nrdy-marketing-engine/freemium-account-creation-flow/fixtures';
import fetchEnrollment from '@nrdy-marketing-engine/freemium-account-creation-flow/src/api/fetch-enrollment';
import UserContextFetch from '@nrdy-marketing-engine/organic/app/helpers/user-context-fetch';
import { render } from '@testing-library/react';
import { RequestCookies } from 'next/dist/compiled/@edge-runtime/cookies';
import { redirect } from 'next/navigation';
import Page from './page';

jest.mock('@nrdy-marketing-engine/freemium-account-creation-flow/src/api/fetch-enrollment');
const mockFetchEnrollment = fetchEnrollment as jest.MockedFunction<typeof fetchEnrollment>;

jest.mock('next/navigation');

jest.mock(
  '@nrdy-marketing-engine/freemium-account-creation-flow/src/pages/enrollment-flow',
  () => 'vt-enrollment-flow'
);

const mockCookies = new RequestCookies(new Headers({ cookie: 'vt_authentication_token=token' }));
jest.mock('next/headers', () => ({ cookies: () => mockCookies, headers: jest.fn() }));

describe('Page', () => {
  const props = { params: { item: '1' }, searchParams: {} };

  beforeEach(() => {
    const ucf = UserContextFetch.prototype;
    jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.spyOn(ucf, 'students', 'get').mockResolvedValue(fixtures.students);
    jest.spyOn(ucf, 'clientData', 'get').mockResolvedValue(fixtures.clientData);
    mockFetchEnrollment.mockResolvedValue(fixtures.enrollment);
  });

  it('renders successfully', async () => {
    const { container } = render(await Page(props));
    expect(container).toMatchSnapshot();
    expect(document.querySelector('vt-enrollment-flow')).toBeInTheDocument();
    expect(redirect).not.toHaveBeenCalled();
  });

  it('redirects if user is not logged in', async () => {
    jest
      .spyOn(UserContextFetch.prototype, 'students', 'get')
      .mockRejectedValue(new Error('not logged in'));

    render(await Page(props));
    expect(redirect).toHaveBeenCalledWith('/membership/signup?redirect_to=/membership/enroll/1');
  });

  it('redirects if item is not found', async () => {
    mockFetchEnrollment.mockRejectedValue(new Error('Not found'));

    render(await Page(props));
    expect(redirect).toHaveBeenCalledWith('/membership/signup?redirect_to=/membership/enroll/1');
  });

  it('redirects if item is not free and user is not a membership client', async () => {
    jest.spyOn(UserContextFetch.prototype, 'students', 'get').mockResolvedValue([]);
    mockFetchEnrollment.mockResolvedValue({ ...fixtures.enrollment, price_cents: 100 });

    render(await Page(props));
    expect(redirect).toHaveBeenCalledWith('/membership/signup?redirect_to=/membership/enroll/1');
  });

  it('does not redirect if item is not free but user is a membership client', async () => {
    mockFetchEnrollment.mockResolvedValue({ ...fixtures.enrollment, price_cents: 100 });
    render(await Page(props));
    expect(redirect).not.toHaveBeenCalled();
  });

  it('redirects if item is not available', async () => {
    mockFetchEnrollment.mockResolvedValue({ ...fixtures.enrollment, schedule_summary: null });

    render(await Page(props));
    expect(redirect).toHaveBeenCalledWith('/membership/signup?redirect_to=/membership/enroll/1');
  });
});
