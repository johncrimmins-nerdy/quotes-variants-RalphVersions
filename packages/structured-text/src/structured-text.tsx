import Heading from '@nrdy-marketing-engine/components/src/heading';
import { filterKnownComponents } from '@nrdy-marketing-engine/nsp-component';
import { Testimonial } from '@nrdy-marketing-engine/testimonial';
import {
  isBlock,
  isBlockquote,
  isHeading,
  isList,
  isListItem,
  isParagraph,
} from 'datocms-structured-text-utils';
import dynamic from 'next/dynamic';
import {
  StructuredText as DatoStructuredText,
  renderNodeRule,
} from 'react-datocms/structured-text';
import { twMerge } from 'tailwind-merge';
import { StructuredTextContent, StructuredTextProps } from '../@types/schema';
import Tick from '../svg/tick.svg?svgr';
import isContentPresent from './is-content-present';

const NspComponent = dynamic(
  () => import('@nrdy-marketing-engine/nsp-component/src/nsp-component')
);

/**
 * Rebuilds the structured text content in order to fill in defaults for any blocks
 * in the text that are not supported.
 */
function safeContent(content: StructuredTextContent) {
  const blocks = [...(content.blocks || [])];
  content.value.document.children.forEach((child) => {
    if (isBlock(child) && !content.blocks.some((block) => block.id === child.item)) {
      blocks.push({ __typename: 'UnsupportedBlock', id: child.item });
    }
  });

  return { ...content, blocks };
}

/**
 * Customize styled looking node level using baseClassName as fallback
 * used for heading tags like h1, h2, ..., h6
 */

const getCustomClassNamesByLevel = (baseClassName: string, level: number) => {
  const classes = {
    4: twMerge('mt-4', baseClassName),
  };
  return classes[level] ?? baseClassName;
};

/**
 * A component that handles StructuredText fields from NSP, rendering the text, headings, buttons,
 * etc in a way that aligns with our style system. As a fall back it can also receive a string
 * for markdown, so it can be used to render all kinds of text.
 */
function StructuredText({
  centerContent,
  content,
  containerClassName = 'container-lg',
  contentClassName,
  className,
  paragraphClassName,
  headingClassName,
  eyebrowClassName,
  v2Theme = false,
}: StructuredTextProps) {
  const baseClassName = 'prose flex-1 max-w-full last:mb-0';
  const headingClassNames = twMerge('mb-4', baseClassName, contentClassName);
  const notEmptyContainerClassName = containerClassName ? containerClassName : 'container-lg';

  if (!isContentPresent(content)) return null;

  if (typeof content === 'string')
    return (
      <div className={twMerge(notEmptyContainerClassName, 'prose max-w-full', className)}>
        {content}
      </div>
    );

  return (
    <div
      className={twMerge(
        notEmptyContainerClassName,
        className,
        centerContent && 'h-full flex flex-col items-center'
      )}
    >
      <DatoStructuredText
        customNodeRules={[
          renderNodeRule(isHeading, ({ node, children, key }) => (
            <div className={getCustomClassNamesByLevel(headingClassNames, node.level)} key={key}>
              <Heading
                className={headingClassName}
                eyebrowClassName={eyebrowClassName}
                level={node.level}
              >
                {node.children[0]['value']}
              </Heading>
            </div>
          )),
          renderNodeRule(isParagraph, ({ node, children, key }) => (
            <div className={baseClassName} key={key}>
              <p className={paragraphClassName}>{children}</p>
            </div>
          )),
          renderNodeRule(isList, ({ node, children, key }) => (
            <ul className="mb-4 last:mb-0" key={key}>
              {children}
            </ul>
          )),
          renderNodeRule(isListItem, ({ node, children, key }) => (
            <li className="flex gap-2 mb-2 last:mb-0" key={key}>
              <Tick className="flex-0 w-[24px]" />
              {children}
            </li>
          )),
          renderNodeRule(isBlockquote, ({ node, key }) => (
            <Testimonial
              className="my-6 last:mb-0"
              content={node.children[0].children[0]['value']}
              key={key}
              name={node.attribution}
            />
          )),
        ]}
        data={safeContent(content)}
        renderBlock={({ record }) => {
          if (!filterKnownComponents([record]).length) return null;

          return (
            <div className="my-6 last:mb-0">
              <NspComponent {...record} v2Theme={v2Theme} />
            </div>
          );
        }}
      />
    </div>
  );
}

export default StructuredText;
