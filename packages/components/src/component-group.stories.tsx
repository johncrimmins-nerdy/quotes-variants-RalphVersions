import { ThemedComponents } from '@nrdy-marketing-engine/theming';
import { omitBy } from '@s-libs/micro-dash';
import { Meta, StoryObj } from '@storybook/react';
import ComponentGroup from './component-group';

export default { component: ComponentGroup, title: 'Component Group' } as Meta;

function omitCustomProps(props) {
  return omitBy(props, (_, key) => key.includes('.theme.'));
}

// To demo this component well, we use custom storybook arguments to specify the colors
// of the `theme` properties for each of the two ComponentGroup elements in the demo.

const makeTheme = (args, num) => ({
  primaryColor: args[`${num}.theme.primaryColor`],
  secondaryColor: args[`${num}.theme.secondaryColor`],
  textColor: args[`${num}.theme.textColor`],
  backgroundColor: args[`${num}.theme.backgroundColor`],
});

export const Default: StoryObj<typeof ComponentGroup> = {
  argTypes: {
    '0.theme.backgroundColor': { control: 'color', defaultValue: '#ffffff' },
    '0.theme.textColor': { control: 'color', defaultValue: '#000000' },
    '0.theme.primaryColor': { control: 'color', defaultValue: '#6c81ba' },
    '0.theme.secondaryColor': { control: 'color', defaultValue: '#ef7f88' },
    '1.theme.backgroundColor': { control: 'color', defaultValue: '#ffffff' },
    '1.theme.textColor': { control: 'color', defaultValue: '#000000' },
    '1.theme.primaryColor': { control: 'color', defaultValue: '#6c81ba' },
    '1.theme.secondaryColor': { control: 'color', defaultValue: '#ef7f88' },
    theme: { table: { disable: true } },
    prevTheme: { table: { disable: true } },
    style: { table: { disable: true } },
    children: { table: { disable: true } },
  } as any,
  render: (args) => (
    <ThemedComponents>
      <ComponentGroup {...omitCustomProps(args)} theme={makeTheme(args, 0)}>
        <div className="text-center">
          <p className="mb-4">This is the content of the component group</p>
          <div className="flex gap-4 justify-center">
            <button className="rounded-full bg-primary text-white py-3 px-8">
              A primary button
            </button>
            <button className="rounded-full bg-secondary text-white py-3 px-8">
              A secondary button
            </button>
          </div>
        </div>
      </ComponentGroup>
      <ComponentGroup {...omitCustomProps(args)} theme={makeTheme(args, 1)}>
        <div className="text-center">
          <p className="mb-4">This is the content of the second component group</p>
          <div className="flex gap-4 justify-center">
            <button className="rounded-full bg-primary text-white py-3 px-8">
              A primary button
            </button>
            <button className="rounded-full bg-secondary text-white py-3 px-8">
              A secondary button
            </button>
          </div>
        </div>
      </ComponentGroup>
    </ThemedComponents>
  ),
};
