import { internalLinksMock } from '@test/mocks/vtwa/internal-links-mock';
import { renderHook } from '@testing-library/react';
import { LinkList } from '../@types/schema';
import useLinkBlocksAsInternalLinks from './use-link-blocks-as-internal-links';

describe('useLinkBlocksAsInternalLinks', () => {
  it('transforms data into InternalLinks', () => {
    const input: LinkList = internalLinksMock;
    const { result } = renderHook(() => useLinkBlocksAsInternalLinks(input));

    expect(result.current.length).toBeGreaterThan(0);
    for (const item of result.current) {
      expect(item.title).toBeTruthy();
      expect(item.internalLinks.length).toBeGreaterThan(0);
    }
  });
});
