import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import { Meta, StoryObj } from '@storybook/react';
import ButtonCard from './button-card';
import ComponentGroup from './component-group';

export default { component: ButtonCard, title: 'Card/Button Card' } as Meta;

const content = buildSimpleStructuredText(
  'This is a button card with structured text and no special theming.'
);

export const Default: StoryObj<typeof ButtonCard> = {
  args: {
    href: 'http://www.example.com',
    content,
  },
};

export const GridAndTheming: StoryObj<typeof ButtonCard> = {
  render: (args) => (
    <ComponentGroup className="bg-gray-200">
      <div className="container-lg">
        <div className="grid lg:grid-cols-3 gap-8">
          <ButtonCard href="http://www.example.com" {...args} className="prose max-w-full">
            <h3 className="font-semibold mb-1">
              <div className="block text-sm text-secondary mb-1">Eyebrow</div>
              Heading One
            </h3>
            <p>This is the main paragraph content of this link block.</p>
            <a href="http://www.example.com/somewhere/else">Go somewhere else</a>
          </ButtonCard>
          <ButtonCard href="http://www.example.com" {...args} className="prose max-w-full">
            <h3 className="font-semibold mb-1">
              <div className="block text-sm text-secondary mb-1">Eyebrow</div>
              Heading Two
            </h3>
            <p>This is the main paragraph content of this link block.</p>
          </ButtonCard>
          <ButtonCard href="http://www.example.com" {...args} className="prose max-w-full">
            <h3 className="font-semibold mb-1">
              <div className="block text-sm text-secondary mb-1">Eyebrow</div>
              Heading Three
            </h3>
            <p>This is the main paragraph content of this link block.</p>
          </ButtonCard>
        </div>
      </div>
    </ComponentGroup>
  ),
};
