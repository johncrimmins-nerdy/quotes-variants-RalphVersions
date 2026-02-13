import { TwoColumnContainer } from '@nrdy-marketing-engine/components';
import { GridContainer } from '@nrdy-marketing-engine/grid-container';
import { StructuredText, buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import { Meta, StoryObj } from '@storybook/react';
import { ComponentProps } from 'react';
import { BlueShiftAccordion } from './index';

export default { component: BlueShiftAccordion, title: 'Surfaces/accordion' } as Meta;

const exampleAccordionItems = [
  {
    id: 1,
    question: 'Where can I find the best tutors?',
    answer: 'at Varsity Tutors',
    category: 'Tutoring',
  },
  {
    id: 2,
    question: 'How does tutoring help my child?',
    answer: 'it helps them learn and grow ',
    category: 'Tutoring',
  },
  {
    id: 3,
    question: 'When can I start my Varsity tutors account?',
    answer: 'Immedietly!',
    category: 'Tutoring',
  },
];

export const Default: StoryObj<typeof BlueShiftAccordion> = {
  args: {
    accordionItems: exampleAccordionItems,
    fully_expandable: false,
  },
};

export const FullyExpandable: StoryObj<typeof BlueShiftAccordion> = {
  args: {
    accordionItems: exampleAccordionItems,
    fully_expandable: true,
  },
};

export const WrappedByGridContainer: StoryObj<typeof GridContainer> = {
  args: {
    columns: {
      mobile: 1,
      tablet: 2,
      desktop: 3,
    },
    itemLayout: [{ mobile_cols: 1, tablet_cols: 2 }],
    items: [
      <BlueShiftAccordion accordionItems={exampleAccordionItems} />,
      <BlueShiftAccordion accordionItems={exampleAccordionItems} />,
      <BlueShiftAccordion accordionItems={exampleAccordionItems} />,
    ],
  } as Partial<ComponentProps<typeof GridContainer>>,
  render: (args) => <GridContainer {...args} />,
};

export const WrappedByTwoColumnContainer: StoryObj<typeof TwoColumnContainer> = {
  args: {
    items: [
      <StructuredText content={buildSimpleStructuredText('Frequently Asked Questions')} />,
      <BlueShiftAccordion accordionItems={exampleAccordionItems} />,
    ],
  } as Partial<ComponentProps<typeof TwoColumnContainer>>,
  render: (args) => <TwoColumnContainer {...args} />,
};
