import { act, render } from '@testing-library/react';
import { redirect } from 'next/navigation';
import UserContextFetch from '../../helpers/user-context-fetch';
import Page from './page';

jest.mock('@nrdy-marketing-engine/forms/src/components/freemium-account-form', () => 'vt-form');
jest.mock(
  '../../nme-page-fetch',
  () => () =>
    Promise.resolve({
      nmePage: {
        body: [],
        seoMetadata: {
          description: 'Signup',
          title: 'Signup page',
        },
      },
    })
);

jest.mock('../../helpers/user-context-fetch', () => {
  return jest.fn().mockImplementation(() => {
    return {
      userContext: Promise.resolve({}),
    };
  });
});

jest.mock('next/navigation', () => ({
  redirect: jest.fn(),
}));

describe('Page', () => {
  it('should render the form', async () => {
    await act(async () => render(await Page()));
    expect(document.querySelector('vt-form')).toBeInTheDocument();
    expect(redirect).not.toHaveBeenCalled();
  });

  it('redirects if the user is logged in', async () => {
    (UserContextFetch as jest.Mock).mockImplementation(() => {
      return {
        userContext: Promise.resolve({ user: { id: '1' } }),
      };
    });

    await act(async () => render(await Page()));
    expect(redirect).toHaveBeenCalledWith('/my-learning');
  });
});
