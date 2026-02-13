import fetchLinkBlocks from '@nrdy-marketing-engine/internal-links/src/fetch-link-blocks';
import { render } from '@testing-library/react';
import AsyncLinkContainers from '.';

jest.mock('@nrdy-marketing-engine/internal-links/src/fetch-link-blocks', () =>
  jest.fn().mockResolvedValue({})
);

jest.mock('next/headers', () => ({
  headers: jest.fn().mockReturnValue(new Headers({ 'x-nme-path': '/' })),
}));

describe('<AsyncLinkContainers />', () => {
  it('fetches link blocks and renders', async () => {
    render(await AsyncLinkContainers());
    expect(fetchLinkBlocks).toHaveBeenCalledWith('/');
  });
});
