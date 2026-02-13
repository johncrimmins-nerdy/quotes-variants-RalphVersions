import { StructuredTextContent, buildStructuredText } from '@nrdy-marketing-engine/structured-text';

/** Builds a list of links as StructuredText */
export const buildLinkList = (
  links: Array<{ href: string; text: string }>
): StructuredTextContent =>
  buildStructuredText({
    children: [
      {
        type: 'list',
        style: 'bulleted',
        children: links.map((link: any) => {
          return {
            type: 'listItem',
            children: [
              {
                type: 'paragraph',
                children: [
                  {
                    url: link.href,
                    type: 'link',
                    children: [
                      {
                        type: 'span',
                        value: link.text,
                      },
                    ],
                  },
                ],
              },
            ],
          };
        }),
      },
    ],
  });
