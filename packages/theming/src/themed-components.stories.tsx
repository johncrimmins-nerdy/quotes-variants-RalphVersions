import { Meta, StoryObj } from '@storybook/react';
import clsx from 'clsx';
import { ReactNode, useContext } from 'react';
import { ThemeProps } from '../@types/theme-props';
import ThemeContext from './theme-context';
import ThemedComponents from './themed-components';

export default { component: ThemedComponents, title: 'Theming/Themed Components' } as Meta;

interface ThemedChildProps {
  children: ReactNode;
  className?: string;
  theme: ThemeProps;
}

function ThemedChild({ className, children }: ThemedChildProps) {
  const themeContext = useContext(ThemeContext);

  const classes = clsx({
    'py-24 bg-background text-text text-center transition-all': true,
    'pt-0': themeContext.theme.sameBackgroundAsPrevious,
    [className]: !!className,
  });

  return (
    <div className={classes} style={themeContext.theme.themeStyles}>
      {children}
    </div>
  );
}

const makeTheme = (args, num) => ({
  primaryColor: args[`${num}.theme.primaryColor`],
  secondaryColor: args[`${num}.theme.secondaryColor`],
  textColor: args[`${num}.theme.textColor`],
  backgroundColor: args[`${num}.theme.backgroundColor`],
});

export const Default: StoryObj<typeof ThemedComponents> = {
  argTypes: {
    '0.theme.backgroundColor': { control: 'color' },
    '0.theme.textColor': { control: 'color' },
    '1.theme.backgroundColor': { control: 'color' },
    '1.theme.textColor': { control: 'color' },
    items: { table: { disable: true } },
  } as any,
  args: {
    '0.theme.backgroundColor': '#ffffff',
    '0.theme.textColor': '#000000',
    '1.theme.backgroundColor': '#eeeeee',
    '1.theme.textColor': '#000000',
  } as any,
  render: (args) => (
    <ThemedComponents>
      <ThemedChild theme={makeTheme(args, 0)}>ITEM ONE</ThemedChild>
      <ThemedChild theme={makeTheme(args, 1)}>ITEM TWO</ThemedChild>
    </ThemedComponents>
  ),
};
