import { Meta, StoryObj } from '@storybook/react';
import MultipleChoicePanel from './multiple-choice-panel';

export default {
  component: MultipleChoicePanel,
  title: 'Form/Panels/Multiple Choice Panel',
} as Meta;

export const Default: StoryObj<typeof MultipleChoicePanel> = {
  argTypes: {
    _modelApiKey: { control: false },
    formData: { table: { disabled: true } },
  },
  args: {
    formData: {},
    name: 'choices',
    nmeCentered: false,
    backButton: {},
    choices: ['Choice one', 'Choice two', 'Choice three', 'Choice four'],
    checkboxes: false,
    headline: 'Please select a choice from below',
    validationErrors: {},
  },
};
