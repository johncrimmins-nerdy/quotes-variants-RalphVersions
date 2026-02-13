import useGraphqlClient from '@blueshift-ui/fetch/dist/hooks/use-graphql-client';
import { render } from '@testing-library/react';
import { GraphQLProvider } from './graphql';

jest.mock('@blueshift-ui/fetch/dist/hooks/use-graphql-client');
const useGraphqlClientMock = useGraphqlClient as jest.Mock;

describe('GraphQLProvider', () => {
  it('renders provider', () => {
    const mockClient = { url: 'http://localhost/graphql' };
    useGraphqlClientMock.mockReturnValue(mockClient);

    render(
      <GraphQLProvider>
        <div>Child component</div>
      </GraphQLProvider>
    );

    expect(useGraphqlClientMock).toHaveBeenCalledTimes(1);
  });

  it('renders children components', () => {
    const { getByText } = render(
      <GraphQLProvider>
        <div>Child component</div>
      </GraphQLProvider>
    );

    expect(getByText('Child component')).toBeInTheDocument();
  });
});
