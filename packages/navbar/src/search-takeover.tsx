import { useSearchResults } from '@nrdy-marketing-engine/search';
import Search from '@nrdy-marketing-engine/search/src/search';
import dynamic from 'next/dynamic';
import { useEffect } from 'react';
import { useUnmount } from 'react-use';
import CloseButton from './close-button';

const SearchResults = dynamic(() => import('@nrdy-marketing-engine/search/src/search-results'));

/**
 * Renders a search box and results that take over the screen. Perfect for mobile devices.
 */
function SearchTakeover({ onClose, menu }: { menu: NavigationMenu; onClose: () => void }) {
  const [searchResults, handleSearch] = useSearchResults();

  // Prevent scrolling when search results are visible
  const setNoScroll = (hidden: boolean) =>
    document.documentElement.classList.toggle('overflow-hidden', hidden);

  useEffect(() => {
    setNoScroll(Array.isArray(searchResults) && searchResults.length > 0);
  }, [searchResults]);

  // Re-enable scrolling when we stop using this component
  useUnmount(() => setNoScroll(false));

  return (
    <>
      <div className="flex items-center gap-4 mx-auto justify-between w-full xl:py-1">
        <Search
          autoFocus
          className="xl:-ml-2 xl:-mr-3 focus:mr-0 focus:ml-0 flex-1 border-gray-400 text-black"
          onSearch={handleSearch}
          placeholder={menu.right.search.placeholder}
        />
        <CloseButton className="py-5 px-3 -my-2 -mx-2" onClick={onClose} />
      </div>
      <SearchResults
        className="fixed top-[62px] left-0 right-0 bottom-0 bg-white overflow-y-auto px-3 pb-3 text-black"
        results={searchResults}
      />
    </>
  );
}

export default SearchTakeover;
