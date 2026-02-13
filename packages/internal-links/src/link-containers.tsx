import clsx from 'clsx';
import { LinkList } from '../@types/schema';
import InternalLinks from './internal-links';
import useLinkBlocksAsInternalLinks from './use-link-blocks-as-internal-links';

export interface LinkContainerProps {
  className?: string;
  links: LinkList;
}

export default function LinkContainers({ className, links }: LinkContainerProps) {
  const internalLinkProps = useLinkBlocksAsInternalLinks(links);

  if (!internalLinkProps.length) return null;

  return (
    <>
      {internalLinkProps.map((internalLinkProp) => (
        <div className={clsx('container-xl', className)}>
          <InternalLinks
            internalLinks={internalLinkProp.internalLinks}
            key={internalLinkProp.title}
            title={internalLinkProp.title}
          />
        </div>
      ))}
    </>
  );
}
