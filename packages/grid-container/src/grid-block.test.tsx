import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import classNames from 'classnames';
import GridBlock from './grid-block';

jest.mock('@nrdy-marketing-engine/components/src/grid-layout', () => 'vt-grid-layout');
jest.mock('@nrdy-marketing-engine/components/src/nsp-image', () => 'vt-nsp-image');
jest.mock('@nrdy-marketing-engine/components/src/heading', () => 'vt-heading');
jest.mock('@nrdy-marketing-engine/components/src/content', () => 'vt-content');

describe('GridBlock Component', () => {
  const columns = {
    mobile: 1,
    tablet: 1,
    desktop: 1,
  };

  const items = [
    {
      image: {
        url: 'https://www.example.com/v1/path/to/image.jpg',
        width: 100,
        height: 100,
      },
      heading: 'Hello',
      content: 'Here is an item',
    },
  ];

  const itemLayout = [
    {
      mobile_cols: 1,
      mobile_rows: 1,
      tablet_cols: 1,
      tablet_rows: 1,
      desktop_cols: 1,
      desktop_rows: 1,
    },
  ];

  it('should render with Grid Layout', async () => {
    const { container } = render(
      <GridBlock columns={columns} itemLayout={itemLayout} items={items} variant="cards" />
    );
    expect(container.firstChild).toMatchSnapshot();
    expect(container.querySelectorAll('vt-grid-layout').length).toEqual(1);
  });

  it('should render when variant is plain', async () => {
    const { container } = render(
      <GridBlock columns={columns} itemLayout={itemLayout} items={items} variant="plain" />
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should render with an item', async () => {
    const { container } = render(
      <GridBlock columns={columns} itemLayout={itemLayout} items={items} variant="cards" />
    );
    expect(container.querySelectorAll('vt-nsp-image').length).toEqual(1);
    expect(container.querySelectorAll('vt-heading').length).toEqual(1);
    expect(container.querySelector('vt-heading').textContent).toEqual(items[0].heading);
    expect(container.querySelectorAll('vt-content').length).toEqual(1);
    expect(container.querySelector('vt-content').textContent).toEqual(items[0].content);
  });

  it('should render with an item spanning based on resolution', async () => {
    const { container } = render(
      <GridBlock columns={columns} itemLayout={itemLayout} items={items} variant="cards" />
    );
    const gridClasses = classNames(
      'col-span-4',
      'row-span-1',
      'md:col-span-8',
      'md:row-span-1',
      'xl:col-span-12',
      'xl:row-span-1'
    );

    expect(container.children[0].children[0].className).toEqual(
      `${gridClasses} rounded flex flex-col overflow-hidden shadow-lg bg-white`
    );
  });

  it('should render with heading', async () => {
    const { container } = render(
      <GridBlock
        columns={columns}
        heading="mock heading"
        itemLayout={itemLayout}
        items={[]}
        variant="cards"
      />
    );
    expect(container).toMatchSnapshot();
    expect(container.querySelector('vt-heading').textContent).toEqual('mock heading');
  });

  it('should render with content', async () => {
    const { container } = render(
      <GridBlock
        columns={columns}
        content="mock content"
        itemLayout={itemLayout}
        items={[]}
        variant="cards"
      />
    );
    expect(container).toMatchSnapshot();
    expect(container.querySelector('vt-content').textContent).toEqual('mock content');
  });

  it('should render with both heading and content', async () => {
    const { container } = render(
      <GridBlock
        columns={columns}
        content="mock content"
        heading="mock heading"
        itemLayout={itemLayout}
        items={[]}
        variant="cards"
      />
    );
    expect(container).toMatchSnapshot();
    expect(container.querySelector('vt-heading').textContent).toEqual('mock heading');
    expect(container.querySelector('vt-content').textContent).toEqual('mock content');
  });
});
