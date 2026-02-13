'use client';

import Accordion from '@blueshift-ui/surfaces/dist/components/accordion';
import React, { useState } from 'react';

export interface AccordionProps {
  fully_expandable?: boolean;
  /** An array of components for the accordion items. */
  query_string: string;
}

const mockHookReturn = [
  {
    id: 1,
    question: 'What is the meaning of life?',
    answer: '42',
    category: 'Life',
    updated_at: '2020-01-01',
    created_at: '2020-01-01',
  },
  {
    id: 2,
    question: 'where is waldo?',
    answer: 'in the crowd',
    category: 'waldo',
    updated_at: '2020-01-01',
    created_at: '2020-01-01',
  },
  {
    id: 3,
    question: 'what happens when the universe alingns?',
    answer: 'we all die',
    category: 'Life',
    updated_at: '2020-01-01',
    created_at: '2020-01-01',
  },
];

interface UseControlledAccordionProps {
  fully_expandable: boolean;
}

const useControlledAccordion = ({ fully_expandable }: UseControlledAccordionProps) => {
  const [expanded, setExpanded] = useState<number | false>(false);
  const handleChange = (panel: number) => (event: React.SyntheticEvent, isExpanded: boolean) =>
    setExpanded(isExpanded ? panel : false);

  const controlledProps = (panelId: number) =>
    !fully_expandable
      ? {
          expanded: expanded === panelId,
          onChange: handleChange(panelId),
        }
      : {};

  return { controlledProps };
};

interface BlushiftAccordionProps {
  accordionItems: any[];
  fully_expandable?: boolean;
}

function BlueShiftAccordion({ accordionItems, fully_expandable = false }: BlushiftAccordionProps) {
  const { controlledProps } = useControlledAccordion({ fully_expandable });

  return (
    <>
      {accordionItems.map((item) => (
        <Accordion title={item.question} {...controlledProps(item.id)} key={item.id}>
          <>{item.answer}</>
        </Accordion>
      ))}
    </>
  );
}

function FaqAccordion({ query_string, fully_expandable = false }: AccordionProps) {
  // make a call a hook that gets data from oppossum related to FAQ questions, it should accept a query str
  // const { data: accordionItems, setData } = useFaqs({ queryStr: query_string });

  return <BlueShiftAccordion accordionItems={mockHookReturn} fully_expandable={fully_expandable} />;
}

export { BlueShiftAccordion };
export default FaqAccordion;
