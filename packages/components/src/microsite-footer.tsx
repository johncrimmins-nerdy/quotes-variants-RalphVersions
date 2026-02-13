import ColumnsMobileAccordion, { ColumnProps } from './columns-mobile-accordion';
import { SimpleFooter } from '@nrdy-marketing-engine/footer';
import { ComponentProps } from 'react';

/** A microsite footer component that displays ColumnsMobileAccordion and SimpleFooter */
export interface MicrositeFooterProps {
  bottomLine?: ComponentProps<typeof SimpleFooter>;
  className?: string;
  columns: ColumnProps[];
}

export function LightMicrositeFooter({ columns, bottomLine }: MicrositeFooterProps) {
  const columnsMobileAccordionProps = {
    showSeparator: true,
    columns: columns,
  };
  return (
    <footer className="bg-white container-xl">
      <ColumnsMobileAccordion {...columnsMobileAccordionProps} />
      <SimpleFooter className="mt-24" tag="div" {...bottomLine} />
    </footer>
  );
}

export function DarkMicrositeFooter({ columns, bottomLine }: MicrositeFooterProps) {
  const columnsMobileAccordionProps = {
    titlesCssClass: 'text-white',
    showSeparator: false,
    columns: columns,
  };
  return (
    <footer className="bg-dark text-white container-xl">
      <ColumnsMobileAccordion {...columnsMobileAccordionProps} />
      <SimpleFooter className="mt-24" tag="div" {...bottomLine} />
    </footer>
  );
}

export default function MicrositeFooter({ columns }: MicrositeFooterProps) {
  // default to light footer for now
  return <LightMicrositeFooter columns={columns} />;
}
