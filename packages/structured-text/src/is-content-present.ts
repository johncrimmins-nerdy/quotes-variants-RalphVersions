import { StructuredTextContent } from '../@types/schema';

function dastNodeIsPresent(node): boolean {
  return !!node.value || node.type === 'block' || node.children?.some(dastNodeIsPresent);
}

/**
 * Returns true if the given StructuredTextContent contains at least one content node
 * which isn't simply an empty string.
 */
export default function isContentPresent(content: string | StructuredTextContent): boolean {
  if (typeof content === 'string') return !!content;
  return content?.value?.document?.children?.some(dastNodeIsPresent);
}
