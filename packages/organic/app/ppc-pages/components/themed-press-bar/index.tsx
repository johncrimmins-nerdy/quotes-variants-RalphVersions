'use client';

import * as styles from './index.css';

import { PressBar } from '@nrdy-marketing-engine/press-bar';
import { PressBarProps } from '@nrdy-marketing-engine/press-bar/@types/schema';
import { ThemedComponents } from '@nrdy-marketing-engine/theming';

export default function ThemedPressBar(pressBarProps: PressBarProps) {
  return (
    <div className={styles.pressBar}>
      <ThemedComponents>
        <PressBar {...pressBarProps} />
      </ThemedComponents>
    </div>
  );
}
