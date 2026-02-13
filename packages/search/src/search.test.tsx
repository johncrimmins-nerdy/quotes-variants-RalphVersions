import '@testing-library/jest-dom';
import { fireEvent, render } from '@testing-library/react';
import Search from './search';

describe('Search', () => {
  it('renders when bordered is true', async () => {
    const { container } = render(
      <Search onClick={jest.fn()} onFocus={jest.fn()} onSearch={jest.fn()} />
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('renders when bordered is false', async () => {
    const { container } = render(
      <Search bordered={false} onClick={jest.fn()} onFocus={jest.fn()} onSearch={jest.fn()} />
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('renders when bordered is false', async () => {
    const searchMock = jest.fn();
    const { container } = render(
      <Search bordered={false} onClick={jest.fn()} onFocus={jest.fn()} onSearch={searchMock} />
    );
    fireEvent.input(container.firstChild);
    expect(container.firstChild).toMatchSnapshot();
    expect(searchMock).toHaveBeenCalled();
  });
});
