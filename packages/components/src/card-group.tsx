import Card, { CardArgs } from './card';
import GridLayout from './grid-layout';

function CardGroup({ cardItems }: { cardItems?: CardArgs[] }) {
  if (!cardItems) return null;

  const cards = cardItems.map((item, index) => (
    <Card classname="col-span-4 xl:col-span-3" key={index} {...item} />
  ));

  return <GridLayout className="grid-flow-row pb-12">{cards}</GridLayout>;
}

export default CardGroup;
