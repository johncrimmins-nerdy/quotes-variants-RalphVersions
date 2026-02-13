import { Meta, StoryObj } from '@storybook/react';
import Content from './content';

export default { component: Content, title: 'Content' } as Meta;

export const Default: StoryObj<typeof Content> = {
  args: {
    heading: 'Content Example',
    children:
      '## Heading\n\nThis is some content. You can have **bold** text or _italics_. You can also render lists:\n\n- List item one\n- List item two\n- List item three',
  },
};
