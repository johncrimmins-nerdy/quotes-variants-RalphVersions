import { useMemo } from 'react';

const buildPaginationItems = (currentPage: number, totalPages: number) => {
  // Show links for first page, last page and pages next to the current page,
  // unless current page is up to 3 pages after page 1 or 3 pages before last page,
  // in these cases show all pages in between first page and current page plus one
  // or all pages between last page and current page minus one.

  const pages = [];
  const nearEdgeThreshold = 4;
  const previousPageIndex = currentPage - 1;

  // Page where to start showing the pagination items close to current page
  const currentIsNearStartThreshold = currentPage > nearEdgeThreshold;
  const closestPageStart = Math.min(previousPageIndex, totalPages - 2);
  const pageStart = currentIsNearStartThreshold ? closestPageStart : 1;

  // Page where to end showing the pagination items close to current page
  const currentIsNearEndThreshold = totalPages - currentPage < nearEdgeThreshold;
  const closestPageEnd = Math.max(currentPage + 1, 3);
  const pageEnd = currentIsNearEndThreshold ? totalPages : closestPageEnd;

  for (let page = 1; page <= totalPages; page++) {
    const pageIsFirstCurrentOrLast = [1, totalPages, currentPage].includes(page);
    const pageOutOfBounds = page < pageStart || page > pageEnd;
    const pageIsOneStepFromStartOrEnd = page === pageStart - 1 || page === pageEnd + 1;

    if (!pageIsFirstCurrentOrLast && pageOutOfBounds) {
      if (pageIsOneStepFromStartOrEnd) {
        pages.push({
          label: '...',
        });
      }

      continue;
    }

    pages.push({
      label: page,
      page: page,
      isCurrentPage: page === currentPage,
    });
  }

  return pages;
};

/**
 * Renders pagination links.
 */
function Pagination({
  currentPage = 1,
  pageParam = 'page',
  totalPages,
  url,
}: {
  currentPage?: number;
  pageParam?: string;
  totalPages: number;
  url: string;
}) {
  const pages = buildPaginationItems(currentPage, totalPages);
  const [baseUrl, queryString] = useMemo(() => url.split('?'), [url]);
  const queryParams = useMemo(() => (queryString ? queryString.split('&') : []), [queryString]);
  const buildPageUrl = (page) => `${baseUrl}?${[...queryParams, `${pageParam}=${page}`].join('&')}`;

  return (
    <ul className="flex">
      <li className="mr-2">
        {currentPage > 1 ? <a href={buildPageUrl(currentPage - 1)}>Previous</a> : <>Previous</>}
      </li>
      {pages.map((pageItem, index) => (
        <li className={`mx-2 ${pageItem.isCurrentPage && 'font-bold'}`} key={index}>
          {pageItem.page ? (
            <a href={buildPageUrl(pageItem.page)}>{pageItem.label}</a>
          ) : (
            <>{pageItem.label}</>
          )}
        </li>
      ))}
      <li className="ml-2">
        {currentPage < totalPages ? <a href={buildPageUrl(currentPage + 1)}>Next</a> : <>Next</>}
      </li>
    </ul>
  );
}

export default Pagination;
