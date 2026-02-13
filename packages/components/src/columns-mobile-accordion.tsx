import { Accordion } from '@nrdy-marketing-engine/accordion';
import { StructuredText, StructuredTextContent } from '@nrdy-marketing-engine/structured-text';
import { twMerge } from 'tailwind-merge';

export interface ColumnProps {
  /** StructuredText block or an array of { text, href } link objects */
  content?: StructuredTextContent | LinkProps[];
  /** A heading to render above the columns */
  heading: string;
}

export interface ColumnsAccordionProps {
  /** optional classes to add to the main div */
  className?: string;
  /** Link lists displayed in the footer */
  columns: ColumnProps[];
  /** optional separator */
  showSeparator?: boolean;
  /** optional class to override titles presentation in Accordion */
  titlesCssClass?: string;
}

/** This component is expected to render StructuredText in columns but it also supports a list of links for simpler cases */
interface LinkProps {
  href: string;
  text: string;
}
function renderLinks(links: LinkProps[]) {
  const rendered_links = links.map((link, index) => (
    <li key={index}>
      <a href={link.href}>{link.text}</a>
    </li>
  ));

  return <ul>{rendered_links}</ul>;
}
const isLink = (content: any): content is LinkProps =>
  content.hasOwnProperty('href') && content.hasOwnProperty('text');

const isLinksArray = (content: any): content is LinkProps[] =>
  Array.isArray(content) && content.every(isLink);

/** Columns are shown as columns on desktop */
function ColumnsAsGrid({ columns, className, showSeparator = false }: ColumnsAccordionProps) {
  return (
    <div className={twMerge('hidden lg:grid grid-flow-col gap-4 auto-cols-fr', className)}>
      {columns.map((linkList, index) => (
        <div key={index}>
          <h3 className={twMerge('text-lg font-bold my-0', showSeparator ? 'py-4' : 'py-5')}>
            {linkList.heading}
          </h3>

          {showSeparator && (
            <div className="w-4 h-0.5 mb-3.5 border-b-2 border-b-current text-link" />
          )}

          {isLinksArray(linkList.content) ? (
            renderLinks(linkList.content)
          ) : (
            <StructuredText content={linkList.content} />
          )}
        </div>
      ))}
    </div>
  );
}

/** Columns are shown as accordion on mobile */
function ColumnsAsAccordion({ columns, titlesCssClass = 'text-black' }: ColumnsAccordionProps) {
  const items = columns.map((linkList) => ({
    heading: linkList.heading,
    item: isLinksArray(linkList.content) ? (
      renderLinks(linkList.content)
    ) : (
      <StructuredText content={linkList.content} />
    ),
  }));
  return (
    <div className="lg:hidden">
      <Accordion items={items} titlesCssClass={titlesCssClass} />
    </div>
  );
}

function ColumnsMobileAccordion({
  columns,
  className,
  titlesCssClass,
  showSeparator,
}: ColumnsAccordionProps) {
  // override styling for structured text insides
  const styleOverrides = '[&_a]:no-underline [&_a]:text-current [&_p]:leading-8 [&_li>svg]:hidden';

  return (
    <nav className={twMerge(styleOverrides, className)}>
      <ColumnsAsGrid columns={columns} showSeparator={showSeparator} />
      <ColumnsAsAccordion columns={columns} titlesCssClass={titlesCssClass} />
    </nav>
  );
}

export default ColumnsMobileAccordion;
