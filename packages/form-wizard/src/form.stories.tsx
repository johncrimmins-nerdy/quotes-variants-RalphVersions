import { Meta, StoryObj } from '@storybook/react';
import * as placeholders from '../fixtures/form';
import Form from './form';

export default { component: Form, title: 'Form/Form' } as Meta;

export const Default: StoryObj<typeof Form> = {
  argTypes: {
    steps: {
      control: { type: 'select' },
      options: ['vt_homepage_leadform', 'vt_homepage_info_leadform'],
    },
  },
  args: {
    steps: 'vt_homepage_leadform' as any,
  },
  render: (args) => <Form steps={placeholders[args.steps].leadForm.steps} />,
};
