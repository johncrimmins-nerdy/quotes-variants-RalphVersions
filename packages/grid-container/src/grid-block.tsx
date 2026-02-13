import Content from '@nrdy-marketing-engine/components/src/content';
import NspImage from '@nrdy-marketing-engine/components/src/nsp-image';
import Heading from '@nrdy-marketing-engine/components/src/heading';
import GridLayout from '@nrdy-marketing-engine/components/src/grid-layout';
import { ColumnLayout, ItemLayout } from '../@types/grid';
import { ComponentProps } from 'react';
import classNames from 'classnames';

/* Dynamic Tailwind classes to always include:
   col-span-1 col-span-2 col-span-3 col-span-4 col-span-5 col-span-6 col-span-7 col-span-8 col-span-9 col-span-10 col-span-11 col-span-12
   row-span-1 row-span-2 row-span-3 row-span-4 row-span-5 row-span-6 row-span-7 row-span-8 row-span-9 row-span-10 row-span-11 row-span-12
   md:col-span-1 md:col-span-2 md:col-span-3 md:col-span-4 md:col-span-5 md:col-span-6 md:col-span-7 md:col-span-8 md:col-span-9 md:col-span-10 md:col-span-11 md:col-span-12
   md:row-span-1 md:row-span-2 md:row-span-3 md:row-span-4 md:row-span-5 md:row-span-6 md:row-span-7 md:row-span-8 md:row-span-9 md:row-span-10 md:row-span-11 md:row-span-12
   xl:col-span-1 xl:col-span-2 xl:col-span-3 xl:col-span-4 xl:col-span-5 xl:col-span-6 xl:col-span-7 xl:col-span-8 xl:col-span-9 xl:col-span-10 xl:col-span-11 xl:col-span-12
   xl:row-span-1 xl:row-span-2 xl:row-span-3 xl:row-span-4 xl:row-span-5 xl:row-span-6 xl:row-span-7 xl:row-span-8 xl:row-span-9 xl:row-span-10 xl:row-span-11 xl:row-span-12
*/

interface GridBlockItemProps {
  columns: ColumnLayout;
  content?: string;
  heading?: string;
  image?: ComponentProps<typeof NspImage>;
  layout: ItemLayout;
  variant: 'cards' | 'plain';
}
function getColSpan(mult: number, span: number | string, columns: number | string) {
  return (mult * Number(span || 1)) / Number(columns || 1);
}

function GridBlockItem(props: GridBlockItemProps) {
  const { image, content, heading, layout, variant, columns } = props;
  const { mobile_cols, mobile_rows, tablet_cols, tablet_rows, desktop_cols, desktop_rows } =
    layout || {};

  const gridClasses = classNames(
    `col-span-${getColSpan(4, mobile_cols, columns.mobile)}`,
    `row-span-${mobile_rows || 1}`,
    `md:col-span-${getColSpan(8, tablet_cols, columns.tablet)}`,
    `md:row-span-${tablet_rows || 1}`,
    `xl:col-span-${getColSpan(12, desktop_cols, columns.desktop)}`,
    `xl:row-span-${desktop_rows || 1}`
  );

  const classes = classNames(gridClasses, 'rounded flex flex-col overflow-hidden', {
    [`shadow-lg bg-white`]: variant === 'cards',
  });

  return (
    <div className={classes}>
      {image && (
        <div>
          <NspImage {...image} />
        </div>
      )}
      <div className={`flex-1 ${variant === 'cards' ? 'p-5 xl:p-6' : 'mt-5 xl:mt-6'}`}>
        {heading && (
          <Heading className="text-xl mb-3" level={3}>
            {heading}
          </Heading>
        )}
        <Content>{content}</Content>
      </div>
    </div>
  );
}

/* Dynamic Tailwind classes to always include:
   grid-cols-1 grid-cols-2 grid-cols-3 grid-cols-4 grid-cols-5 grid-cols-6 grid-cols-7 grid-cols-8 grid-cols-9 grid-cols-10 grid-cols-11 grid-cols-12
   md:grid-cols-1 md:grid-cols-2 md:grid-cols-3 md:grid-cols-4 md:grid-cols-5 md:grid-cols-6 md:grid-cols-7 md:grid-cols-8 md:grid-cols-9 md:grid-cols-10 md:grid-cols-11 md:grid-cols-12
   xl:grid-cols-1 xl:grid-cols-2 xl:grid-cols-3 xl:grid-cols-4 xl:grid-cols-5 xl:grid-cols-6 xl:grid-cols-7 xl:grid-cols-8 xl:grid-cols-9 xl:grid-cols-10 xl:grid-cols-11 xl:grid-cols-12
*/

interface GridBlockProps {
  center?: boolean;
  columns: ColumnLayout;
  container?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  content?: string;
  heading?: string;
  headingContainer?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  itemLayout?: ItemLayout[];
  items: {
    [key: string]: any;
    image?: ComponentProps<typeof NspImage>;
  }[];
  variant: 'cards' | 'plain';
}

function GridBlock({
  heading,
  center,
  content,
  columns,
  items,
  itemLayout = [],
  variant,
}: GridBlockProps) {
  const headerGridClasses =
    'col-span-4 md:col-span-8 lg:col-span-12 xl:col-span-12 2xl:col-span-12';
  const gridLayoutClasses = 'xl:max-w-screen-xl xl:mx-auto px-0 mx-8';

  return (
    <>
      {heading && (
        <GridLayout className={gridLayoutClasses}>
          <Heading
            center={center}
            className={`${headerGridClasses} font-thin ${content ? 'mb-4' : 'mb-10'}`}
            level={2}
          >
            {heading}
          </Heading>
        </GridLayout>
      )}
      {content && (
        <GridLayout className={gridLayoutClasses}>
          <Content center={center} className={`${headerGridClasses}  mb-10 text-lg`}>
            {content}
          </Content>
        </GridLayout>
      )}
      <GridLayout className={gridLayoutClasses}>
        {items.map((item, index) => (
          <GridBlockItem
            {...item}
            columns={columns}
            key={index}
            layout={itemLayout[index]}
            variant={variant}
          />
        ))}
      </GridLayout>
    </>
  );
}

export default GridBlock;
