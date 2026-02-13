import clsx from 'clsx';
import { FocusEventHandler, MouseEventHandler, MutableRefObject, forwardRef, useRef } from 'react';

interface SearchArgs {
  autoFocus?: boolean;
  className?: string;
  minimized?: boolean;
  onClick?: MouseEventHandler<HTMLInputElement>;
  onFocus?: FocusEventHandler<HTMLInputElement>;
  onSearch: Function;
  placeholder?: string;
}

/**
 * Renders a Search input with a callback for when the user enters text into the control.
 */
const Search = forwardRef(function Search(
  { placeholder, className = '', onFocus, minimized, onSearch, onClick, autoFocus }: SearchArgs,
  ref: MutableRefObject<HTMLInputElement>
) {
  const internalRef = useRef<HTMLInputElement>();

  return (
    <input
      aria-label="Search"
      autoFocus={autoFocus}
      className={clsx(
        'bg-no-repeat bg-[0.5rem_center]',
        "bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjI0Ij48cGF0aCBkPSJNMTUuNSAxNGgtLjc5bC0uMjgtLjI3YTYuNSA2LjUgMCAxMC0uNy43bC4yNy4yOHYuNzlsNSA0Ljk5TDIwLjQ5IDE5bC00Ljk5LTV6bS02IDBhNC41IDQuNSAwIDExLS4wMS04Ljk5QTQuNSA0LjUgMCAwMTkuNSAxNHoiIGZpbGw9IiNhZWFlYWUiLz48L3N2Zz4=')]",
        'rounded-full py-1 pl-8 pr-2 text-sm focus:outline-none border-[1px] transition-all',
        'w-[42px] focus:border-link md:border-gray-400 md:w-[calc(min(25vw,260px))]',
        minimized && 'xl:border-transparent xl:pr-0 xl:w-[42px] xl:focus:w-[25vw] xl:focus:pr-4',
        !className.includes('border-') && 'border-transparent',
        "hover:bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTE1LjUgMTRIMTQuNzFMMTQuNDMgMTMuNzNDMTUuNTI0NyAxMi40NTQzIDE2LjA4MjYgMTAuODA0IDE1Ljk4NjUgOS4xMjU3NkMxNS44OTA1IDcuNDQ3NDggMTUuMTQ4IDUuODcxNjggMTMuOTE0OSA0LjcyOTE3QzEyLjY4MTggMy41ODY2NiAxMS4wNTQgMi45NjYzIDkuMzczMyAyLjk5ODMzQzcuNjkyNTcgMy4wMzAzNiA2LjA4OTYyIDMuNzEyMjkgNC45MDA5NiA0LjkwMDk2QzMuNzEyMjkgNi4wODk2MiAzLjAzMDM2IDcuNjkyNTcgMi45OTgzMyA5LjM3MzNDMi45NjYzIDExLjA1NCAzLjU4NjY2IDEyLjY4MTggNC43MjkxNyAxMy45MTQ5QzUuODcxNjggMTUuMTQ4IDcuNDQ3NDggMTUuODkwNSA5LjEyNTc2IDE1Ljk4NjVDMTAuODA0IDE2LjA4MjYgMTIuNDU0MyAxNS41MjQ3IDEzLjczIDE0LjQzTDE0IDE0LjcxVjE1LjVMMTkgMjAuNDlMMjAuNDkgMTlMMTUuNSAxNFYxNFpNOS41IDE0QzguODkxOTEgMTQuMDI5NCA4LjI4NDE4IDEzLjkzNSA3LjcxMzYxIDEzLjcyMjdDNy4xNDMwMyAxMy41MTA0IDYuNjIxNDcgMTMuMTg0NSA2LjE4MDQ5IDEyLjc2NDhDNS43Mzk1MSAxMi4zNDUgNS4zODgyOSAxMS44NDAyIDUuMTQ4MDggMTEuMjgwOEM0LjkwNzg3IDEwLjcyMTQgNC43ODM2NyAxMC4xMTkgNC43ODI5OSA5LjUxMDI0QzQuNzgyMzEgOC45MDE0NCA0LjkwNTE3IDguMjk4ODQgNS4xNDQxNCA3LjczODlDNS4zODMxMSA3LjE3ODk2IDUuNzMzMjEgNi42NzMzMyA2LjE3MzI1IDYuMjUyNjJDNi42MTMyOSA1LjgzMTkgNy4xMzQxMyA1LjUwNDg2IDcuNzA0MjMgNS4yOTEyN0M4LjI3NDMzIDUuMDc3NjggOC44ODE4NCA0Ljk4MTk5IDkuNDkgNS4wMUMxMC42NDU1IDUuMDYzMjIgMTEuNzM2MiA1LjU1OTM4IDEyLjUzNTYgNi4zOTU1QzEzLjMzNSA3LjIzMTYyIDEzLjc4MTcgOC4zNDM0NiAxMy43ODMgOS41MDAyM0MxMy43ODQzIDEwLjY1NyAxMy4zNCAxMS43Njk4IDEyLjU0MjUgMTIuNjA3N0MxMS43NDUgMTMuNDQ1NiAxMC42NTU0IDEzLjk0NDIgOS41IDE0WiIgZmlsbD0iIzRENkREMSIvPgo8L3N2Zz4K')]",
        "focus:bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTE1LjUgMTRIMTQuNzFMMTQuNDMgMTMuNzNDMTUuNTI0NyAxMi40NTQzIDE2LjA4MjYgMTAuODA0IDE1Ljk4NjUgOS4xMjU3NkMxNS44OTA1IDcuNDQ3NDggMTUuMTQ4IDUuODcxNjggMTMuOTE0OSA0LjcyOTE3QzEyLjY4MTggMy41ODY2NiAxMS4wNTQgMi45NjYzIDkuMzczMyAyLjk5ODMzQzcuNjkyNTcgMy4wMzAzNiA2LjA4OTYyIDMuNzEyMjkgNC45MDA5NiA0LjkwMDk2QzMuNzEyMjkgNi4wODk2MiAzLjAzMDM2IDcuNjkyNTcgMi45OTgzMyA5LjM3MzNDMi45NjYzIDExLjA1NCAzLjU4NjY2IDEyLjY4MTggNC43MjkxNyAxMy45MTQ5QzUuODcxNjggMTUuMTQ4IDcuNDQ3NDggMTUuODkwNSA5LjEyNTc2IDE1Ljk4NjVDMTAuODA0IDE2LjA4MjYgMTIuNDU0MyAxNS41MjQ3IDEzLjczIDE0LjQzTDE0IDE0LjcxVjE1LjVMMTkgMjAuNDlMMjAuNDkgMTlMMTUuNSAxNFYxNFpNOS41IDE0QzguODkxOTEgMTQuMDI5NCA4LjI4NDE4IDEzLjkzNSA3LjcxMzYxIDEzLjcyMjdDNy4xNDMwMyAxMy41MTA0IDYuNjIxNDcgMTMuMTg0NSA2LjE4MDQ5IDEyLjc2NDhDNS43Mzk1MSAxMi4zNDUgNS4zODgyOSAxMS44NDAyIDUuMTQ4MDggMTEuMjgwOEM0LjkwNzg3IDEwLjcyMTQgNC43ODM2NyAxMC4xMTkgNC43ODI5OSA5LjUxMDI0QzQuNzgyMzEgOC45MDE0NCA0LjkwNTE3IDguMjk4ODQgNS4xNDQxNCA3LjczODlDNS4zODMxMSA3LjE3ODk2IDUuNzMzMjEgNi42NzMzMyA2LjE3MzI1IDYuMjUyNjJDNi42MTMyOSA1LjgzMTkgNy4xMzQxMyA1LjUwNDg2IDcuNzA0MjMgNS4yOTEyN0M4LjI3NDMzIDUuMDc3NjggOC44ODE4NCA0Ljk4MTk5IDkuNDkgNS4wMUMxMC42NDU1IDUuMDYzMjIgMTEuNzM2MiA1LjU1OTM4IDEyLjUzNTYgNi4zOTU1QzEzLjMzNSA3LjIzMTYyIDEzLjc4MTcgOC4zNDM0NiAxMy43ODMgOS41MDAyM0MxMy43ODQzIDEwLjY1NyAxMy4zNCAxMS43Njk4IDEyLjU0MjUgMTIuNjA3N0MxMS43NDUgMTMuNDQ1NiAxMC42NTU0IDEzLjk0NDIgOS41IDE0WiIgZmlsbD0iIzRENkREMSIvPgo8L3N2Zz4K')]",
        className
      )}
      name="search"
      onClick={onClick}
      onFocus={onFocus}
      onInput={() => onSearch((ref || internalRef).current?.value)}
      placeholder={placeholder}
      ref={ref || internalRef}
      type="search"
    />
  );
});

export default Search;
