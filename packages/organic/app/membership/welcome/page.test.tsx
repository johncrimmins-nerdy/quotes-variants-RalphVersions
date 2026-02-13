import { render } from '@testing-library/react';
import Page from './page';

jest.mock(
  '@nrdy-marketing-engine/learner-forms/src/welcome-first-learner-form',
  () => 'vt-welcome-first-learner-form'
);
jest.mock('@nrdy-marketing-engine/server/src/user/context', () => ({
  UserProvider: 'vt-user-provider',
}));

describe('Page', () => {
  it('renders', () => {
    render(<Page />);
    expect(document.querySelector('vt-welcome-first-learner-form')).toBeInTheDocument();
  });
});
