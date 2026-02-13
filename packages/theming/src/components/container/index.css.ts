/* eslint-disable sort-keys */
// makes no sense to alpha-sort keys because we sort by size (xs, sm, md ...)

/**
 * This file defines CSS variables used for responsive design, so that we can
 * position elements relative to the screen size, and adapt the container layout
 * on a per-component basis.
 */

import { createVar, globalStyle, style } from '@vanilla-extract/css';
import { screens } from '../../screens';

type Breakpoint = keyof Omit<typeof screens, '2xl'> | 'xxl';
type Device = 'mobile' | 'tablet' | 'desktop';

const breakpoints: Record<Breakpoint, string> = {
  xs: createVar(),
  sm: createVar(),
  md: createVar(),
  lg: createVar(),
  xl: createVar(),
  xxl: createVar(),
};

/** Generates an object where each key is a breakpoint and each value is returned by the given callback function */
const forEachBreakpoint = (cb: (key: Breakpoint) => string) =>
  Object.fromEntries(Object.keys(breakpoints).map((key: Breakpoint) => [key, cb(key)])) as Record<
    Breakpoint,
    string
  >;

/** Variables that specify the amount of inner padding between the breakpoint and containers */
const padding: Record<Device, string> = {
  /** Padding at xs, sm */
  mobile: createVar(),
  /** Padding at md */
  tablet: createVar(),
  /** Padding at lg, xl, xxl */
  desktop: createVar(),
};

/** Variables that calculate the widths of each container */
const widths = forEachBreakpoint(() => createVar());

/** Variables that calculate the space between the edge of the window and each container */
const gutters = forEachBreakpoint(() => createVar());

globalStyle(':root', {
  vars: {
    [breakpoints.xs]: screens.xs,
    [breakpoints.sm]: screens.sm,
    [breakpoints.md]: screens.md,
    [breakpoints.lg]: screens.lg,
    [breakpoints.xl]: screens.xl,
    [breakpoints.xxl]: screens['2xl'],

    [padding.mobile]: '2rem',
    [padding.tablet]: '2rem',
    [padding.desktop]: '3rem',

    [widths.xs]: `calc(min(100vw, ${breakpoints.xs}) - ${padding.mobile})`,
    [widths.sm]: widths.xs,
    [widths.md]: widths.xs,
    [widths.lg]: widths.xs,
    [widths.xl]: widths.xs,
    [widths.xxl]: widths.xs,

    [gutters.xs]: `calc(min(100vw - ${widths.xs}) / 2)`,
    [gutters.sm]: gutters.xs,
    [gutters.md]: gutters.xs,
    [gutters.lg]: gutters.xs,
    [gutters.xl]: gutters.xs,
    [gutters.xxl]: gutters.xs,
  },

  // at each breakpoint, the container widths and gutters change
  // e.g. if you use "containerWidths.md", it will change at each breakpoint, up to md
  '@media': {
    [`(min-width: ${screens.sm})`]: {
      vars: {
        [widths.sm]: `calc(${breakpoints.sm} - ${padding.mobile})`,
        [widths.md]: widths.sm,
        [widths.lg]: widths.sm,
        [widths.xl]: widths.sm,
        [widths.xxl]: widths.sm,

        [gutters.sm]: `calc((100vw - ${widths.sm}) / 2)`,
        [gutters.md]: gutters.sm,
        [gutters.lg]: gutters.sm,
        [gutters.xl]: gutters.sm,
        [gutters.xxl]: gutters.sm,
      },
    },
    [`(min-width: ${screens.md})`]: {
      vars: {
        [widths.md]: `calc(${breakpoints.md} - ${padding.tablet})`,
        [widths.lg]: widths.md,
        [widths.xl]: widths.md,
        [widths.xxl]: widths.md,

        [gutters.md]: `calc((100vw - ${widths.md}) / 2)`,
        [gutters.lg]: gutters.md,
        [gutters.xl]: gutters.md,
        [gutters.xxl]: gutters.md,
      },
    },
    [`(min-width: ${screens.lg})`]: {
      vars: {
        [widths.lg]: `calc(${breakpoints.lg} - ${padding.desktop})`,
        [widths.xl]: widths.lg,
        [widths.xxl]: widths.lg,

        [gutters.lg]: `calc((100vw - ${widths.lg}) / 2)`,
        [gutters.xl]: gutters.lg,
        [gutters.xxl]: gutters.lg,
      },
    },
    [`(min-width: ${screens.xl})`]: {
      vars: {
        [widths.xl]: `calc(${breakpoints.xl} - ${padding.desktop})`,
        [widths.xxl]: widths.xl,

        [gutters.xl]: `calc((100vw - ${widths.xl}) / 2)`,
        [gutters.xxl]: widths.xl,
      },
    },
    [`(min-width: ${screens.xxl})`]: {
      vars: {
        [widths.xxl]: `calc(${breakpoints.xxl} - ${padding.desktop})`,
        [gutters.xxl]: `calc((100vw - ${widths.xxl}) / 2)`,
      },
    },
  },
});

/** A map of container classes for each breakpoint. These can be easily redefined for special cases, such as carousels */
export const container: Omit<Record<Breakpoint, string>, 'xs' | 'sm'> = {
  md: style({}),
  lg: style({}),
  xl: style({}),
  xxl: style({}),
};

/** We also define these as `.container-md` etc, for backwards-compatibility with tailwind classes */
for (const breakpoint of Object.keys(container) as Breakpoint[]) {
  globalStyle(`.container-${breakpoint}, ${container[breakpoint]}`, {
    marginLeft: 'auto',
    marginRight: 'auto',
    maxWidth: widths[breakpoint],
    width: '100%',
  });
}

export const vars = {
  breakpoints,
  gutters,
  padding,
  widths,
};
