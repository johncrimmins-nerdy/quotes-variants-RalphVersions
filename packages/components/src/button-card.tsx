'use client';

import { createId } from '@nrdy-marketing-engine/create-id';
import { StructuredText, StructuredTextContent } from '@nrdy-marketing-engine/structured-text';
import type { ThemeProps } from '@nrdy-marketing-engine/theming/@types/theme-props';
import Theme from '@nrdy-marketing-engine/theming/src/theme';
import { ReactNode, useRef } from 'react';
import { twMerge } from 'tailwind-merge';

export interface ButtonCardProps {
  _modelApiKey?: 'button_card';
  children?: ReactNode;
  className?: string;
  content?: StructuredTextContent;
  href: string;
}

const buttonCardTheme: ThemeProps = {
  textColor: '#000',
  backgroundColor: '#fff',
};

function ButtonCard({ href, content, children, className }: ButtonCardProps) {
  const buttonLabel = useRef(createId());

  return (
    <div
      className={twMerge(
        // position, padding and borders (offset by 6px to create overlay effect)
        'rounded-lg border-text border-2 p-[12px_24px_24px_12px] relative ml-[6px] mt-[6px] z-0 box-border',
        // align items top-left (necessary for <button>)
        'flex flex-1 text-left align-top',
        // on hover, the background color fills in
        'hover:bg-text',
        // draw an overlay box offset by 6px (accounting for 2px border)
        'before:rounded-lg before:absolute before:right-[4px] before:bottom-[4px] before:top-[-8px] before:left-[-8px]',
        // border is 'text color', z-index is negative to render behind content
        'before:border-text before:border-2 before:z-[-2] before:bg-white',
        // this hard shadow creates the effect of 2px whitespace gap between base and overlay
        'before:shadow-[2px_2px_0_0_var(--background-color)]',
        // draw any content links above the main outer link
        '[&>div_a]:relative [&>div_a]:z-[1]',
        // clicking makes button look pushed
        'active:before:right-[2px] active:before:bottom-[2px] active:before:top-[-6px] active:before:left-[-6px] active:p-[14px_22px_22px_14px]'
      )}
    >
      <a
        aria-labelledby={buttonLabel.current}
        className="absolute left-[-8px] top-[-8px] right-[-2px] bottom-[-2px]"
        href={href}
      ></a>
      <Theme className={className} id={buttonLabel.current} theme={buttonCardTheme}>
        {content ? (
          <StructuredText
            content={content}
            eyebrowClassName="normal-case font-semibold tracking-normal"
            headingClassName="font-semibold"
          />
        ) : (
          children
        )}
      </Theme>
    </div>
  );
}

export default ButtonCard;
