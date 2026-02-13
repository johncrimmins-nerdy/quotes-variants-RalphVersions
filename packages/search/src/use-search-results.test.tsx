import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import useSearchResults from './use-search-results';

function getHookResult() {
  let result;

  function UseSearchResults() {
    result = useSearchResults();

    return <div>{JSON.stringify(result)}</div>;
  }

  render(<UseSearchResults />);

  return result;
}

const mockSearch = jest.fn();
jest.mock('./search-multi', () => {
  return jest.fn().mockImplementation(() => {
    return { search: mockSearch };
  });
});

describe('useSearchResults', () => {
  describe('returns EMPTY as default ', () => {
    let searchResults;
    let handleSearch;
    let consoleError;

    beforeEach(() => {
      consoleError = jest.spyOn(console, 'error');
      consoleError.mockImplementation(() => {});
      [searchResults, handleSearch] = getHookResult();
    });

    it('and does not call multisearch', async () => {
      expect(searchResults).toEqual('EMPTY');
      await act(async () => {
        await handleSearch();
      });
      expect(mockSearch).not.toHaveBeenCalled();
    });

    it('and calls multisearch when value is present', async () => {
      expect(searchResults).toEqual('EMPTY');
      await act(async () => {
        await handleSearch('value');
      });
      expect(mockSearch).toHaveBeenCalled();
    });

    it('and calls console error when sevice fails', async () => {
      mockSearch.mockImplementation(() => {
        throw new Error('Error while searching');
      });
      expect(searchResults).toEqual('EMPTY');
      await act(async () => {
        await handleSearch('value');
      });
      expect(consoleError).toHaveBeenCalledWith(new Error('Error while searching'));
      expect(mockSearch).toHaveBeenCalled();
    });
  });
});
