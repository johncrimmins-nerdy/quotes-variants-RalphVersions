'use client';

import GridContainer from '@nrdy-marketing-engine/grid-container/src/grid-container';
import { ThemedComponents } from '@nrdy-marketing-engine/theming';

export default function ThemedGridContainer(gridContainerProps) {
  return (
    <ThemedComponents>
      <GridContainer spaced {...gridContainerProps} />
    </ThemedComponents>
  );
}
