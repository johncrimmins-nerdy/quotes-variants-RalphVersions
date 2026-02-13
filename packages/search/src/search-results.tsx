import { SearchResultsType } from '../@types/schema';
import * as searchI18n from '../i18n/search.en.yml';

const {
  en: { search: i18n },
} = searchI18n;

/**
 * Renders a list of search results within a styled container with the given classes.
 * The results are typically pulled via the `useSearchResults` function.
 * @param {*} args.results - The search results
 * @param {*} args.className - The class to style the results container
 * @returns
 */
export default function SearchResults({
  results,
  className,
}: {
  className?: string;
  results: SearchResultsType;
}) {
  if (results === 'ERROR') {
    return (
      <div className={className}>
        <div className="italic p-3 text-sm text-red-600">{i18n.error}</div>
      </div>
    );
  } else if (results === 'FETCHING') {
    return (
      <div className={className}>
        <div className="italic p-3 text-sm">
          <span className="loading-dot inline-block">{i18n.searching}</span>
        </div>
      </div>
    );
  } else if (results && results !== 'EMPTY') {
    const searchResults = results.map((result, index) => {
      if (result.type === 'header') {
        return (
          <div className="uppercase px-3 pb-2 pt-6 text-gray-400 text-sm" key={index}>
            {result.text}
          </div>
        );
      } else {
        return (
          <a
            className={`px-3 py-2 block text-sm ${
              result.href ? 'hover:text-link' : 'text-gray-400'
            }`}
            href={result.href}
            key={index}
          >
            {result.text}
          </a>
        );
      }
    });

    return <div className={className}>{searchResults}</div>;
  } else {
    return null;
  }
}
