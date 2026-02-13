import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import TwoColumnContainer from './two-column-container';

function getOrders(items: NodeListOf<Element>) {
  const orders = [];
  for (let index = 0; index < items.length; index++) {
    orders.push(parseInt(items[index].className.match(/md:order-(\d)/)[1]));
  }
  return orders;
}

describe('Two Column Container', () => {
  const items = ['one', 'two', 'three', 'four', 'five', 'six'].map((number) => ({
    _modelApiKey: 'structured_text_block',
    content: buildSimpleStructuredText(number),
  }));

  it('should render a cell for each item', async () => {
    const { container } = render(<TwoColumnContainer items={items} />);
    expect(container.querySelectorAll('.grid > div').length).toEqual(items.length);
  });

  it('by default reverses the columns on alternate rows', async () => {
    const { container } = render(<TwoColumnContainer items={items} />);
    expect(getOrders(container.querySelectorAll('.grid > div'))).toEqual([0, 1, 3, 2, 4, 5]);
  });

  it('can order the items sequentially', async () => {
    const { container } = render(<TwoColumnContainer items={items} reverseAlternateRows={false} />);
    expect(getOrders(container.querySelectorAll('.grid > div'))).toEqual([0, 1, 2, 3, 4, 5]);
  });

  it('can reverse the columns', async () => {
    const { container } = render(
      <TwoColumnContainer items={items} reverse reverseAlternateRows={false} />
    );
    expect(getOrders(container.querySelectorAll('.grid > div'))).toEqual([1, 0, 3, 2, 5, 4]);
  });

  it('can have the text aligned on the left', async () => {
    const { getByText } = render(
      <TwoColumnContainer heading="## This is a heading" items={items} textAlignment="text-left" />
    );
    const heading = getByText('## This is a heading');
    expect(heading).toHaveClass('text-left');
  });

  it('can have the text aligned on the center', async () => {
    const { getByText } = render(
      <TwoColumnContainer
        heading="## This is a heading"
        items={items}
        textAlignment="text-center"
      />
    );
    const heading = getByText('## This is a heading');
    expect(heading).toHaveClass('text-center');
  });
});
