import { Button } from '@nrdy-marketing-engine/button';
import { isEmpty } from '@s-libs/micro-dash';
import { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

export interface ButtonBlockProps {
  _modelApiKey?: 'button_block';
  buttons?: any;
  center?: boolean;
  children?: ReactNode;
  className?: string;
  v2Theme?: boolean;
}

function ButtonBlock({ buttons, children, className, center, v2Theme }: ButtonBlockProps) {
  if (isEmpty(buttons) && !children) {
    return null;
  }
  if (buttons) {
    children = buttons.map((button, index) => <Button {...button} key={index} v2Theme={v2Theme} />);
  }

  const classes = twMerge(
    'flex md:inline-flex gap-4 flex-col lg:flex-row',
    center ? 'text-center' : '',
    className
  );

  return (
    <>
      <div className={classes}>{children}</div>
    </>
  );
}

export default ButtonBlock;
