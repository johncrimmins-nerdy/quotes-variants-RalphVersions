import { useMemo } from 'react';
import { InternalLinkBlock, LinkBlockList, LinkList, LinkPack } from '../@types/schema';

// Find all keys of an object that end with a given suffix
type KeysOf<T, U extends string> = {
  [K in keyof T]: K extends `${string}_${U}` ? K : never;
}[keyof T];

const MAPPINGS: {
  links: KeysOf<LinkPack & LinkBlockList, 'links'>;
  title: KeysOf<LinkPack & LinkBlockList, 'title'>;
}[] = [
  { links: 'subject_links', title: 'subject_title' },
  { links: 'lo_tutoring_links', title: 'lo_tutoring_title' },
  { links: 'ls_tutoring_links', title: 'ls_tutoring_title' },
  { links: 'international_ls_tutoring_links', title: 'international_ls_tutoring_title' },
  { links: 'related_tutoring_subject_links', title: 'related_tutoring_subject_title' },
];

/**
 * Converts (memoized) links into a common format for use with the `InternalLinks` component.
 */
const useLinkBlocksAsInternalLinks = (linkList: LinkList) =>
  useMemo(() => {
    const output: InternalLinkBlock[] = [];
    if (!linkList) return output;

    for (const { title, links } of MAPPINGS) {
      if (linkList[links]?.length) {
        output.push({
          internalLinks: linkList[links],
          title: linkList[title],
        });
      }
    }

    return output;
  }, [linkList]);

export default useLinkBlocksAsInternalLinks;
