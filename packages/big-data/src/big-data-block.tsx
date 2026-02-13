import { twMerge } from 'tailwind-merge';

interface BigDataBlockProps {
  className?: string;
  content?: string;
  /** Adds the given classes to the component. */
  value?: string;
}

/**
 * Big Data component that displays a data point in large font above
 * some description of the data point
 **/

function BigDataBlock({ value, content, className }: BigDataBlockProps) {
  return (
    <div
      aria-label={`Big Data Info`}
      className={twMerge(className, 'flex flex-col p-2 text-center')}
    >
      <div className="mb-2 text-4xl font-light">{value}</div>
      <p>{content}</p>
    </div>
  );
}

export default BigDataBlock;
