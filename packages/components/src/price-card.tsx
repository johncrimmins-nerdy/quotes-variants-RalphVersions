'use client';

import { StructuredText, StructuredTextContent } from '@nrdy-marketing-engine/structured-text';
import type { ThemeProps } from '@nrdy-marketing-engine/theming/@types/theme-props';
import Theme from '@nrdy-marketing-engine/theming/src/theme';
import { useLDClient } from 'launchdarkly-react-client-sdk';
import { usePathname, useSearchParams } from 'next/navigation';
import { twMerge } from 'tailwind-merge';
import { URLSearchParams } from 'url';
import ButtonBlock from './button-block';

const ecomm643TestPaths = ['/memberships', '/memberships/upgrade/tutoring'];

const appendSearchParams = (href: string, searchParams: URLSearchParams) => {
  if (!searchParams?.toString()) return href;
  const joiner = href.includes('?') ? '&' : '?';
  return `${href}${joiner}${searchParams}`;
};

const constructTestHref = (href: string, ldVariation: boolean) => {
  if (ldVariation === false) return href;
  return href.replace('/membership/checkout', '/checkout');
};

export interface PriceCardProps {
  _modelApiKey?: 'price_card';
  buttons?: {
    href?: string;
    text: string;
    variant?: string;
  }[];
  className?: string;
  content?: StructuredTextContent;
  heading?: StructuredTextContent;
  price?: string;
}

/**
 * A card which renders a heading, price, content and call-to-action.
 */
function PriceCard({ price, heading, content, className, buttons }: PriceCardProps) {
  // PriceCard should reset the theme to black text on white background\
  const path = usePathname();
  const ldClient = useLDClient();

  let ldVariation = false;

  if (ldClient && ecomm643TestPaths.includes(path)) {
    ldVariation = ldClient?.variation('ECOMM-643-memberships-buttons');
  }

  const theme: ThemeProps = {
    backgroundColor: '#fff',
    textColor: '#000',
  };

  const search = useSearchParams();
  const buttonsWithSearch = buttons?.map((button) => ({
    ...button,
    href: appendSearchParams(constructTestHref(button.href, ldVariation), search),
  }));

  return (
    <Theme
      className={twMerge('flex flex-1 flex-col shadow-lg p-6 items-center', className)}
      theme={theme}
    >
      <StructuredText className="text-center mb-4" content={heading} contentClassName="mb-0" />
      {price && <div className="text-center text-4xl mb-4 font-semibold">{price}</div>}
      <StructuredText className="mb-4" content={content} />
      <ButtonBlock
        buttons={buttonsWithSearch}
        className="mt-auto flex flex-col gap-2 justify-items-stretch"
      />
    </Theme>
  );
}

export default PriceCard;
