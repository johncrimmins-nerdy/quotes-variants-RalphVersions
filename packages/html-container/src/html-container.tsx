import type { NspComponentProps } from '@nrdy-marketing-engine/nsp-component';
import clsx from 'clsx';

interface HtmlContainerProps extends NspComponentProps {
  __typename?: 'HtmlContainerRecord';
  /** Adds the given classes to the component. */
  className?: string;
  /** The HTML content to render out. */
  content: string;
}

/**
 * A container component that renders plain HTML text.
 **/
function HtmlContainer({ className, content }: HtmlContainerProps) {
  return (
    <div className={clsx('container-xl', className)}>
      <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: content }} />
    </div>
  );
}

export default HtmlContainer;
