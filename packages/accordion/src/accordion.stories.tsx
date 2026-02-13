import {
  buildSimpleStructuredText,
  buildStructuredText,
} from '@nrdy-marketing-engine/structured-text';
import { Meta, StoryObj } from '@storybook/react';
import Accordion from './accordion';

export default { component: Accordion, title: 'Accordion' } as Meta;

export const Default: StoryObj<typeof Accordion> = {
  args: {
    layout: 'default',
    heading: 'Accordion Example',
    intro: buildSimpleStructuredText(
      'We know your time is important, and no two students are alike. We’ve created three learning support options to let you do your thing, help hold you accountable or bail you out.'
    ),
    items: [
      {
        heading: 'Why choose Varsity Tutors?',
        item: 'If you want your student to work with the most appropriate tutor for their unique needs, do not hesitate to connect with us. We use a personalized approach to pairing students and educators.',
      },
      {
        heading: 'How much does tutoring cost?',
        item: "Several cost factors influence how much you will pay for tutoring. One factor that can influence cost is the expertise of your student's tutor.",
      },
      {
        heading: 'Where can I find a tutor?',
        item: 'Rather than using trial and error to select an excellent educator for your student, just reach out to us.',
      },
    ],
  },
};

export const Complex: StoryObj<typeof Accordion> = {
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    layout: 'split-titles',
    heading: 'Complex Example',
    footer: buildStructuredText({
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
      children: [
        {
          type: 'paragraph',
          children: [
            {
              type: 'span',
              value: 'For more information, contact Varsity Tutors.',
            },
          ],
        },
        {
          item: '122432306',
          type: 'block',
        },
      ],
    }),
    intro: buildSimpleStructuredText(
      'We know your time is important, and no two students are alike. We’ve created three learning support options to let you do your thing, help hold you accountable or bail you out.'
    ),
    items: [
      {
        heading: 'Rich-text example',
        item: {
          _modelApiKey: 'text_container',
          content: buildStructuredText({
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
            children: [
              {
                type: 'heading',
                level: 3,
                children: [
                  {
                    type: 'span',
                    value: 'Why choose Varsity Tutors?',
                  },
                ],
              },
              {
                type: 'paragraph',
                children: [
                  {
                    type: 'span',
                    value:
                      'If you want your student to work with the most appropriate tutor for their unique needs, do not hesitate to connect with us. We use a personalized approach to pairing students and educators.',
                  },
                ],
              },
              {
                item: '122432306',
                type: 'block',
              },
            ],
          }),
        },
      },
      {
        heading: 'Grid view cards example',
        item: {
          _modelApiKey: 'card_view_container',
          mobileView: 'grid',
          tabletView: 'grid',
          desktopView: 'grid',
          columns: 2,
          mobileColumns: 2,
          tabletColumns: 2,
          items: ['one', 'two', 'three', 'four']
            .map((word) => `Here is card ${word}. And a little more text to fill it out.`)
            .map((word) => ({
              _modelApiKey: 'button_card',
              content: buildSimpleStructuredText(word),
            })),
        },
      },
      {
        heading: 'Carousel example',
        item: {
          _modelApiKey: 'card_view_container',
          mobileView: 'carousel',
          tabletView: 'carousel',
          desktopView: 'carousel',
          columns: 1,
          mobileColumns: 1,
          tabletColumns: 1,
          items: ['one', 'two', 'three', 'four']
            .map((word) => `Here is card ${word}. And a little more text to fill it out.`)
            .map((word) => ({
              _modelApiKey: 'price_card',
              price: '$100',
              content: buildSimpleStructuredText(word),
            })),
        },
      },
      {
        heading: 'Long text example (sticky links on scroll)',
        item: (
          <div className="prose">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus et commodo ipsum.
              Cras a quam dictum, ultricies libero sit amet, porta sem. Nunc vitae purus
              scelerisque, mollis massa vitae, egestas augue. Sed efficitur neque odio, nec tempor
              felis ullamcorper at. Praesent tincidunt bibendum nisl ac posuere. Quisque pulvinar
              feugiat arcu, feugiat convallis arcu pulvinar ac. Quisque pulvinar nunc a nisl
              sagittis, sed consectetur nulla cursus.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus et commodo ipsum.
              Cras a quam dictum, ultricies libero sit amet, porta sem. Nunc vitae purus
              scelerisque, mollis massa vitae, egestas augue. Sed efficitur neque odio, nec tempor
              felis ullamcorper at. Praesent tincidunt bibendum nisl ac posuere. Quisque pulvinar
              feugiat arcu, feugiat convallis arcu pulvinar ac. Quisque pulvinar nunc a nisl
              sagittis, sed consectetur nulla cursus.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus et commodo ipsum.
              Cras a quam dictum, ultricies libero sit amet, porta sem. Nunc vitae purus
              scelerisque, mollis massa vitae, egestas augue. Sed efficitur neque odio, nec tempor
              felis ullamcorper at. Praesent tincidunt bibendum nisl ac posuere. Quisque pulvinar
              feugiat arcu, feugiat convallis arcu pulvinar ac. Quisque pulvinar nunc a nisl
              sagittis, sed consectetur nulla cursus.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus et commodo ipsum.
              Cras a quam dictum, ultricies libero sit amet, porta sem. Nunc vitae purus
              scelerisque, mollis massa vitae, egestas augue. Sed efficitur neque odio, nec tempor
              felis ullamcorper at. Praesent tincidunt bibendum nisl ac posuere. Quisque pulvinar
              feugiat arcu, feugiat convallis arcu pulvinar ac. Quisque pulvinar nunc a nisl
              sagittis, sed consectetur nulla cursus.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus et commodo ipsum.
              Cras a quam dictum, ultricies libero sit amet, porta sem. Nunc vitae purus
              scelerisque, mollis massa vitae, egestas augue. Sed efficitur neque odio, nec tempor
              felis ullamcorper at. Praesent tincidunt bibendum nisl ac posuere. Quisque pulvinar
              feugiat arcu, feugiat convallis arcu pulvinar ac. Quisque pulvinar nunc a nisl
              sagittis, sed consectetur nulla cursus.
            </p>
          </div>
        ),
      },
      {
        heading: 'Another item.',
        item: 'Because there are so many links on the left, the content becomes sticky.',
      },
      {
        heading: 'Another item.',
        item: '#2 Because there are so many links on the left, the content becomes sticky.',
      },
      {
        heading: 'Another item.',
        item: '#3 Because there are so many links on the left, the content becomes sticky.',
      },
      {
        heading: 'Another item.',
        item: '#4 Because there are so many links on the left, the content becomes sticky.',
      },
    ],
  },
  render: (args) => (
    <div className="p-6 bg-gray-200">
      <Accordion {...args} />
    </div>
  ),
};
