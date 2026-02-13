'use client';

import { Heading } from '@nrdy-marketing-engine/components';
import {
  NspComponent,
  NspComponentProps,
  isNspComponent,
} from '@nrdy-marketing-engine/nsp-component';
import {
  StructuredText,
  StructuredTextContent,
  isContentPresent,
} from '@nrdy-marketing-engine/structured-text';
import { useMediaQuery } from '@nrdy-marketing-engine/use-media-query';
import { ReactNode, useState } from 'react';
import { twMerge } from 'tailwind-merge';

const { screens } = require('@nrdy-marketing-engine/theming/src/screens');

type AccordionLayout = 'default' | 'split-heading' | 'split-titles';
type AccordionArrow = 'dropup-arrow' | 'dropdown-arrow' | 'right-arrow';
type AccordionAlignment = 'left' | 'right' | 'default';

interface AccordionItem {
  heading: string;
  item: NspComponentProps | ReactNode | NspComponentProps[];
}

interface AccordionToggleable {
  /** A function to handle clicking an item to toggle it. */
  onToggle: (e: any, index: number) => void;
  /** The index of the currently toggled item. */
  toggled: number;
}

type AccordionLayoutProps = AccordionToggleable & AccordionProps;

interface AccordionTitleProps extends AccordionToggleable {
  arrow?: AccordionArrow;
  className?: string;
  index: number;
  title: string;
  titlesCssClass?: string;
}

interface AccordionItemsProps extends AccordionLayoutProps {
  /** Whether to show titles or not. */
  showTitles?: boolean;
}

export interface AccordionProps {
  /** The alignment of the accordion. */
  alignment?: AccordionAlignment;
  /** An optional footer content to go below the accordion. */
  footer?: StructuredTextContent;
  /** An optional heading to go above the accordion. */
  heading?: string;
  /** An optional intro content to go above the accordion. */
  intro?: StructuredTextContent;
  /** An array of components for the accordion items. */
  items: AccordionItem[];
  /** The layout style of this accordion. */
  layout?: AccordionLayout;
  titlesCssClass?: string;
}

function AccordionTitle({
  index,
  onToggle,
  toggled,
  title,
  titlesCssClass,
  arrow,
}: AccordionTitleProps) {
  if (!arrow) {
    arrow = index === toggled ? 'dropup-arrow' : 'dropdown-arrow';
  }

  return (
    <button
      className={`py-4 min-w-full font-bold relative cursor-pointer text-link text-left ${arrow}`}
      onClick={(e) => onToggle(e, index)}
    >
      <span className={titlesCssClass}>{title}</span>
    </button>
  );
}

const AccordionItem = ({
  className,
  item,
  show,
  Tag = 'div',
}: {
  Tag?: keyof JSX.IntrinsicElements;
  className?: string;
  item: NspComponentProps | ReactNode | NspComponentProps[];
  show: boolean;
}) => {
  item = Array.isArray(item) ? item[0] : item;

  return (
    <Tag className={twMerge(className, !show && 'hidden')}>
      {isNspComponent(item) ? <NspComponent {...item} /> : item}
    </Tag>
  );
};

function AccordionItems(props: AccordionItemsProps) {
  const { items, showTitles, toggled } = props;

  return (
    <ul>
      {items.map(({ heading, item }, index) => {
        if (showTitles) {
          return (
            <AccordionTitleWrapper key={index}>
              <AccordionTitle index={index} title={heading} {...props} />
              <AccordionItem className="mb-4" item={item} show={toggled === index} />
            </AccordionTitleWrapper>
          );
        } else {
          return <AccordionItem item={item} key={index} show={toggled === index} Tag="li" />;
        }
      })}
    </ul>
  );
}

/** Wraps an Accordion item title with borders etc. */
const AccordionTitleWrapper = ({ children }) => (
  <li className="border-b border-solid border-gray-300">{children}</li>
);

/** Renders the large heading for the Accordion. */
const AccordionHeading = ({ className, heading }: { className?: string; heading: string }) => (
  <Heading className={twMerge('text-2xl font-bold mb-3', className)} level={2}>
    {heading}
  </Heading>
);

/** Renders a simple intro structured text with small text. */
const AccordionIntro = ({ intro }: { intro: StructuredTextContent }) => (
  <StructuredText content={intro} contentClassName="prose-sm" />
);

/** Creates a two-column grid for an accordion heading, titles, and items. */
const AccordionTwoColumns = ({ children }) => (
  <div className="grid gap-12 items-start grid-cols-[40%_1fr]">{children}</div>
);

/** Renders a centered, margined, structured text footer. */
const AccordionFooter = ({ footer }: { footer: StructuredTextContent }) => (
  <StructuredText className="mt-6 text-center" content={footer} contentClassName="prose-sm" />
);

function SplitHeadingAccordion({ heading, intro, footer, ...itemProps }: AccordionLayoutProps) {
  return (
    <div className="container-xl">
      <AccordionTwoColumns>
        <div className="top-4 sticky">
          {isContentPresent(heading) && <AccordionHeading className="pt-3" heading={heading} />}
          {isContentPresent(intro) && <AccordionIntro intro={intro} {...itemProps} />}
        </div>
        <div className="top-8 sticky overflow-x-hidden m-[0_-1rem] p-[0_1rem]">
          <AccordionItems showTitles {...itemProps} />
        </div>
      </AccordionTwoColumns>
      {isContentPresent(footer) && <AccordionFooter footer={footer} />}
    </div>
  );
}

function SplitTitlesAccordion({ heading, intro, footer, ...itemProps }: AccordionLayoutProps) {
  return (
    <div className="container-xl">
      {isContentPresent(heading) && <AccordionHeading heading={heading} />}
      <AccordionTwoColumns>
        <div className="top-4 sticky overflow-x-hidden m-[0_-1rem] p-[0_1rem]">
          {isContentPresent(intro) && <AccordionIntro intro={intro} />}
          <ul>
            {itemProps.items.map(({ heading }, index) => (
              <AccordionTitleWrapper key={index}>
                <AccordionTitle index={index} title={heading} {...itemProps} arrow="right-arrow" />
              </AccordionTitleWrapper>
            ))}
          </ul>
        </div>
        <div className="top-8 sticky overflow-x-hidden m-[0_-1rem] p-[0_1rem]">
          <AccordionItems {...itemProps} />
        </div>
      </AccordionTwoColumns>
      {isContentPresent(footer) && <AccordionFooter footer={footer} />}
    </div>
  );
}

function DefaultAccordionContents({ heading, intro, footer, ...itemProps }: AccordionLayoutProps) {
  return (
    <>
      {isContentPresent(heading) && <AccordionHeading heading={heading} />}
      {isContentPresent(intro) && <AccordionIntro intro={intro} />}
      <AccordionItems showTitles {...itemProps} />
      {isContentPresent(footer) && <AccordionFooter footer={footer} />}
    </>
  );
}

function DefaultAccordion({ ...itemProps }: AccordionLayoutProps) {
  const alignment = itemProps?.alignment;

  const marginStyle = {
    left: { marginLeft: '0px' },
    right: { marginRight: '0px' },
  };

  if (alignment === 'left' || alignment === 'right') {
    return (
      <section className="container-xl">
        <div className="container-md" style={marginStyle[alignment]}>
          <DefaultAccordionContents {...itemProps} />
        </div>
      </section>
    );
  } else {
    return (
      <section className="container-lg">
        <DefaultAccordionContents {...itemProps} />
      </section>
    );
  }
}

function Accordion(props: AccordionProps) {
  const { items, layout = 'default' } = props;

  // Whatever layout mode we set, the effective layout is always the 'default' (regular full-width
  // accordion) on mobile
  const [isDesktop] = useMediaQuery(screens.lg);
  const effectiveLayout = isDesktop ? layout : 'default';

  // Set up the event handler for which accordion item is toggled.
  // Note that in "split-title" mode (titles on left items on right), the first is open by default.
  const [toggled, setToggled] = useState(-1);
  const handleToggle = (e: any, index: number) => {
    e.preventDefault();

    if (toggled === index && effectiveLayout !== 'split-titles') {
      setToggled(-1);
    } else {
      setToggled(index);
    }
  };

  if (!items.length) return null;

  const layoutProps = {
    ...props,
    layout: effectiveLayout,
    onToggle: handleToggle,
    toggled: effectiveLayout === 'split-titles' && toggled === -1 ? 0 : toggled,
  };

  switch (effectiveLayout) {
    case 'split-heading':
      return <SplitHeadingAccordion {...layoutProps} />;
    case 'split-titles':
      return <SplitTitlesAccordion {...layoutProps} />;
    default:
      return <DefaultAccordion {...layoutProps} />;
  }
}

export default Accordion;
