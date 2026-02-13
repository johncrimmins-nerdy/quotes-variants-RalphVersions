import { Theme } from '@nrdy-marketing-engine/theming';
import { pick } from '@s-libs/micro-dash';
import { Meta, StoryObj } from '@storybook/react';
import Button from './button';

export default { component: Button, title: 'Button' } as Meta;

export const Default: StoryObj<typeof Button> = {
  args: {
    text: 'Get Started',
    loading: false,
    variant: 'primary',
  },
  argTypes: {
    variant: {
      control: {
        type: 'radio',
        options: ['primary', 'secondary'],
      },
    },
  },
};

Default.parameters = {
  design: [
    {
      name: 'Primary on light',
      type: 'figma',
      url: 'https://www.figma.com/file/H2ARxBAS9IRcO46jXeUIi9/Atlas-VT2?node-id=1804%3A3267',
    },
    {
      name: 'Secondary on light',
      type: 'figma',
      url: 'https://www.figma.com/file/H2ARxBAS9IRcO46jXeUIi9/Atlas-VT2?node-id=2650%3A3504',
    },
    {
      name: 'Primary on dark',
      type: 'figma',
      url: 'https://www.figma.com/file/H2ARxBAS9IRcO46jXeUIi9/Atlas-VT2?node-id=2650%3A3595',
    },
    {
      name: 'Secondary on dark',
      type: 'figma',
      url: 'https://www.figma.com/file/H2ARxBAS9IRcO46jXeUIi9/Atlas-VT2?node-id=1804%3A3268',
    },
  ],
};

export const Anchor: StoryObj<typeof Button> = {
  args: {
    text: 'Get Started',
    loading: false,
    href: 'https://www.varsitytutors.com',
    variant: 'primary',
  },
  argTypes: {
    variant: {
      control: {
        type: 'radio',
        options: ['primary', 'secondary'],
      },
    },
  },
};

export const Themed: StoryObj<typeof Button> = {
  ...Default,
  args: {
    primaryColor: '#ccc',
    backgroundColor: '#32a',
    textColor: '#fff',
    ...Default.args,
  } as any,
  argTypes: {
    backgroundColor: { control: { type: 'color' } },
    textColor: { control: { type: 'color' } },
    primaryColor: { control: { type: 'color' } },
  } as any,
  render: (args) => (
    <Theme
      className="py-24 text-center"
      theme={pick(args as any, 'primaryColor', 'backgroundColor', 'textColor') as any}
    >
      <p className="mb-8">
        Changing the primary color of the theme also changes this button, and its text. Try it in
        Canvas!
      </p>
      <Button {...(pick(args, 'text', 'loading', 'variant', 'disabled') as any)} />
    </Theme>
  ),
};
