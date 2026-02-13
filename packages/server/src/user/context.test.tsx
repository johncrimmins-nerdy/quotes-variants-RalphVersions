import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import React from 'react';
import { UserCtx, UserProvider, useUserContext } from './context';

const UserConsumer = () => (
  <UserProvider clientID="mock-client-id">
    <UserCtx.Consumer>{(value) => <samp data-provided-props={value} />}</UserCtx.Consumer>
  </UserProvider>
);

function getHookResult() {
  let result;

  function UseUserContext() {
    result = useUserContext();

    return <div>{JSON.stringify(result)}</div>;
  }

  render(<UseUserContext />);

  return result;
}

describe('UserProvider', () => {
  it('renders the provider with clientID', () => {
    const { container } = render(<UserConsumer />);
    expect(container.firstChild).toMatchSnapshot();
  });
});

describe('useUserContext', () => {
  let result;

  beforeEach(() => {
    jest.spyOn(React, 'useContext').mockImplementation(() => 'mock_client_id');
    result = getHookResult();
  });

  it('provides access to app context objects', () => {
    expect(result).toEqual('mock_client_id');
  });

  it('throws an error when context is undefined', () => {
    jest.spyOn(React, 'useContext').mockImplementation(() => undefined);
    expect(useUserContext).toThrow('useUserContext can only be used within an UserProvider');
  });
});
