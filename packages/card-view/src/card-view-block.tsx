// disable auto-story

import { ComponentProps } from 'react';
import CardView, { ViewType } from './components/card-view';

interface CardViewBlockProps extends ComponentProps<typeof CardView> {
  /** The default number of columns to apply at all breakpoints if not overridden. */
  columns?: 1 | 2 | 3 | 4 | 5 | 6;
  /** The default card view mode to apply at all breakpoints if not overridden. */
  view?: ViewType;
}

/**
 * A simplified version of CardViewContainer for displaying as a child of another component.
 */
const CardViewBlock = ({ columns, view, ...rest }: CardViewBlockProps) => (
  <CardView
    {...rest}
    desktopColumns={rest.desktopColumns || columns}
    desktopView={rest.desktopView || view}
    mobileColumns={rest.mobileColumns || columns}
    mobileView={rest.mobileView || view}
    tabletColumns={rest.tabletColumns || columns}
    tabletView={rest.tabletView || view}
  />
);

export default CardViewBlock;
