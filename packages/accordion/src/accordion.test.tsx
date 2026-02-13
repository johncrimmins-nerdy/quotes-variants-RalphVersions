import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import Accordion, { AccordionProps } from './accordion';

jest.mock('@nrdy-marketing-engine/use-media-query', () => ({
  useMediaQuery: jest.fn().mockReturnValue([true, jest.fn()]),
}));

describe('Accordion Component', () => {
  it('should render nothing if no items', async () => {
    const { container } = render(<Accordion items={[]} layout="default" />);
    expect(container.firstChild).toEqual(null);
  });

  it('clicking question shows answer', async () => {
    const accordion: AccordionProps = {
      items: [
        { heading: 'question 1', item: 'answer 1' },
        { heading: 'question 2', item: 'answer 2' },
      ],
      layout: 'default',
    };

    const { container } = render(<Accordion {...accordion} />);
    expect(container.firstChild).toMatchSnapshot();

    // clicking opens item
    fireEvent.click(screen.getByText('question 1'));
    expect(screen.queryByText('answer 1').classList).not.toContain('hidden');

    // clicking next item closes open item
    fireEvent.click(screen.getByText('question 2'));
    expect(screen.queryByText('answer 1').classList).toContain('hidden');
    expect(screen.queryByText('answer 2').classList).not.toContain('hidden');

    // clicking open item closes it
    fireEvent.click(screen.getByText('question 2'));
    expect(screen.queryByText('answer 2').classList).toContain('hidden');
  });

  it('can render accordion data', async () => {
    const accordion: AccordionProps = {
      layout: 'default',
      items: [
        { heading: 'question 1', item: 'answer 1' },
        { heading: 'question 2', item: 'answer 2' },
      ],
      heading: 'table headline',
    };

    render(<Accordion {...accordion} />);
    expect(screen.getByText('table headline')).toBeVisible();
    expect(screen.getByText('question 1')).toBeVisible();
    expect(screen.getByText('question 2')).toBeVisible();
  });

  it('renders supplied accordion if heading is missing, but content is present', async () => {
    const accordionNoHeadline: AccordionProps = {
      layout: 'default',
      items: [
        { heading: 'question 1', item: 'answer 1' },
        { heading: 'question 2', item: 'answer 2' },
      ],
    };

    render(<Accordion {...accordionNoHeadline} />);
    expect(screen.getByText('question 1')).toBeVisible();
    expect(screen.getByText('question 2')).toBeVisible();
  });

  it('supports split-heading grid layout', async () => {
    const accordionNoHeadline: AccordionProps = {
      layout: 'split-heading',
      heading: 'This is the heading',
      intro: buildSimpleStructuredText('This is the intro'),
      footer: buildSimpleStructuredText('This is the footer'),
      items: [
        { heading: 'question 1', item: 'answer 1' },
        { heading: 'question 2', item: 'answer 2' },
      ],
    };

    const { container } = render(<Accordion {...accordionNoHeadline} />);
    expect(container.querySelector('.grid')).toBeDefined();
    expect(screen.getByText('This is the heading')).toBeVisible();
    expect(screen.getByText('This is the intro')).toBeVisible();
    expect(screen.getByText('This is the footer')).toBeVisible();
  });

  it('supports split-title grid layout', async () => {
    const accordionNoHeadline: AccordionProps = {
      layout: 'split-titles',
      heading: 'This is the heading',
      intro: buildSimpleStructuredText('This is the intro'),
      footer: buildSimpleStructuredText('This is the footer'),
      items: [
        { heading: 'question 1', item: 'answer 1' },
        { heading: 'question 2', item: 'answer 2' },
      ],
    };

    const { container } = render(<Accordion {...accordionNoHeadline} />);
    expect(container.querySelector('.grid')).toBeDefined();
    expect(screen.getByText('This is the heading')).toBeVisible();
    expect(screen.getByText('This is the intro')).toBeVisible();
    expect(screen.getByText('This is the footer')).toBeVisible();
  });

  it('supports accordion left alignment', async () => {
    const accordionNoHeadline: AccordionProps = {
      layout: 'default',
      heading: 'This is the heading',
      intro: buildSimpleStructuredText('This is the intro'),
      footer: buildSimpleStructuredText('This is the footer'),
      items: [{ heading: 'question 1', item: 'answer 1' }],
      alignment: 'left',
    };

    const { container } = render(<Accordion {...accordionNoHeadline} />);
    expect(container.querySelector('.container-md')).toBeDefined();
    expect(
      window.getComputedStyle(container.querySelector('.container-md') as Element).marginLeft
    ).toBe('0px');
  });

  it('supports accordion right alignment', async () => {
    const accordionNoHeadline: AccordionProps = {
      layout: 'default',
      heading: 'This is the heading',
      intro: buildSimpleStructuredText('This is the intro'),
      footer: buildSimpleStructuredText('This is the footer'),
      items: [{ heading: 'question 1', item: 'answer 1' }],
      alignment: 'right',
    };

    const { container } = render(<Accordion {...accordionNoHeadline} />);
    expect(container.querySelector('.container-md')).toBeDefined();
    expect(
      window.getComputedStyle(container.querySelector('.container-md') as Element).marginRight
    ).toBe('0px');
  });
});
