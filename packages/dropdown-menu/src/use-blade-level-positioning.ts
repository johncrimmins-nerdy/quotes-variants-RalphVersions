import { useEffect } from 'react';

export default function useBladeLevelPositioning(isOpen: boolean, areaRef: any, level: number) {
  useEffect(() => {
    if (areaRef.current?.offsetParent?.getBoundingClientRect() === null) {
      return;
    }

    if (isOpen) {
      //get constants
      const paddingOffset = 8;
      const innerWidth = window.innerWidth;
      const innerHeight = window.innerHeight;

      //get style path before areaRect
      const stylePath = areaRef.current?.style;

      //unsetting any previous styles BEFORE getting areaRect
      stylePath.marginLeft = 'unset';
      stylePath.marginTop = 'unset';

      //gets bounding client rectangle AFTER unset to reset original position
      //since resizing viewport would otherwise keep the previous position
      const areaRect = areaRef.current?.getBoundingClientRect();

      if (areaRect?.right > innerWidth) {
        //reposition if outside viewport right
        const overFlowWidth = areaRect.right - innerWidth + paddingOffset;
        stylePath.marginLeft = `-${overFlowWidth}px`;
        stylePath.borderWidth = '1px';
        stylePath.borderStyle = 'solid';
      }
      if (areaRect?.bottom > innerHeight) {
        //reposition if outside viewport bottom
        stylePath.marginTop = `-${areaRect.bottom - innerHeight + 8}px`;
        stylePath.borderWidth = '1px';
        stylePath.borderStyle = 'solid';
      } else {
        //if not outside viewport bottom AND is not a root level menu, add const offset
        if (level > -1) stylePath.marginTop = `-44px`;
      }
    }
  }, [isOpen]);
}
