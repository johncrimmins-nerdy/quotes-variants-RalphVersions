import type { StructuredTextContent } from '../@types/schema';
import type {
  Block,
  Blockquote,
  Code,
  Heading,
  List,
  Paragraph,
  Record,
  ThematicBreak,
} from 'datocms-structured-text-utils';

/** Builds a StructuredTextContent object with the given DAST children, blocks and links. */
export function buildStructuredText({
  children,
  blocks = [],
  links = [],
}: {
  blocks?: Record[];
  children: Array<Paragraph | Heading | List | Code | Blockquote | Block | ThematicBreak>;
  links?: Record[];
}): StructuredTextContent {
  return {
    blocks,
    links,
    value: {
      schema: 'dast',
      document: {
        type: 'root',
        children,
      },
    },
  };
}

/** Builds a StructuredTextContent object with the given string value. */
export function buildSimpleStructuredText(
  value,
  type: 'paragraph' | 'heading' = 'paragraph'
): StructuredTextContent {
  return buildStructuredText({
    children: [
      {
        type,
        level: 2,
        children: [
          {
            type: 'span',
            value,
          },
        ],
      },
    ],
  });
}

export const content: StructuredTextContent = {
  blocks: [
    {
      id: '122432306',
      buttons: [
        {
          text: 'Get Started',
          trigger: 'get-started',
          variant: 'primary',
        },
      ],
      _modelApiKey: 'button_block',
      __typename: 'ButtonBlockRecord',
    },
  ],
  links: [],
  value: {
    schema: 'dast',
    document: {
      type: 'root',
      children: [
        {
          type: 'heading',
          level: 2,
          children: [
            {
              type: 'span',
              value: 'Did you know?',
            },
          ],
        },
        {
          type: 'paragraph',
          children: [
            {
              type: 'span',
              value: 'Varsity Tutors has done all kinds of things.',
            },
          ],
        },
        {
          item: '122432306',
          type: 'block',
        },
      ],
    },
  },
};
