/**
 * Receives a background style and translates it into the appropriate Tailwind class(es).
 * @param {string} style
 * @returns {string} One or more classes understood by Tailwind to color the background
 */
export default function translateBackgroundStyle(style: string): string {
  switch (style) {
    case 'alternate':
      return 'bg-gray-100';
    default:
      return '';
  }
}
