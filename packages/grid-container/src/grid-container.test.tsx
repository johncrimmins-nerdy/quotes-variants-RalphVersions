import PriceCard from '@nrdy-marketing-engine/components/src/price-card';
import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import '@testing-library/jest-dom';
import { getByText, render } from '@testing-library/react';
import { ComponentProps } from 'react';
import { ItemLayout } from '../@types/grid';
import GridContainer from './grid-container';

describe('GridContainer Component', () => {
  it('renders a Grid with items inside', async () => {
    const columns = { mobile: 1, tablet: 1, desktop: 1 };
    const items = ['One', 'Two', 'Three'];
    const itemLayout: ItemLayout[] = [
      { mobile_cols: 2, tablet_cols: 3, desktop_cols: 4 },
      { mobile_cols: 1, tablet_cols: 1, desktop_cols: 1 },
    ];

    const { container } = render(
      <GridContainer
        columns={columns}
        footer={buildSimpleStructuredText('Footer')}
        heading={buildSimpleStructuredText('Heading', 'heading')}
        itemLayout={itemLayout}
        items={items}
      />
    );

    expect(getByText(container, 'Heading')).toBeTruthy();
    expect(getByText(container, 'Footer')).toBeTruthy();

    expect(getByText(container, 'One')).toBeTruthy();
    expect(getByText(container, 'One')).toHaveClass('col-span-2', 'md:col-span-3', 'xl:col-span-4');

    expect(getByText(container, 'Two')).toBeTruthy();
    expect(getByText(container, 'Two')).toHaveClass('col-span-1', 'md:col-span-1', 'xl:col-span-1');

    expect(getByText(container, 'Three')).toBeTruthy();
    expect(getByText(container, 'Three')).toHaveClass(
      'col-span-1',
      'md:col-span-1',
      'xl:col-span-1'
    );
  });

  it('can render text, react elements, and NSP components', async () => {
    const items = [
      'String',
      <div>Element</div>,
      { _modelApiKey: 'price_card', price: '$100' } as ComponentProps<typeof PriceCard>,
    ];

    const { container } = render(<GridContainer columns={{}} items={items} />);

    expect(container).toMatchSnapshot();
  });
});
