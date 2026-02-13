export { StructuredText as StructuredTextContent } from 'datocms-structured-text-utils';

export interface StructuredTextProps {
  _modelApiKey?: 'structured_text_block';
  /** Whether to center the content or not. Comes from a DatoCMS StructuredText field. */
  centerContent?: boolean;
  /** Any extra tailwind classes to wrap around the text content. */
  className?: string;
  /** The class name to apply container styles, defaults to container-lg. */
  containerClassName?: string;
  /** The DAST content from the DatoCMS StructuredText field, or a markdown string. */
  content: string | StructuredTextContent;
  /** Any extra tailwind classes to apply to each structured text content item. */
  contentClassName?: string;
  /** Any extra tailwind classes to apply to eyebrows. */
  eyebrowClassName?: string;
  /** Any extra tailwind classes to apply to headings. */
  headingClassName?: string;
  /** Any extra tailwind classes to apply to paragraph content. */
  paragraphClassName?: string;
  /** Whether to render v2 theme styles or not. */
  v2Theme?: boolean;
}
