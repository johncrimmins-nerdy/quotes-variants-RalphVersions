import { Meta, StoryObj } from '@storybook/react';
import ErrorBoundary from './error-boundary';

export default { component: ErrorBoundary, title: 'Error Boundary' } as Meta;

export const Default: StoryObj<typeof ErrorBoundary> = {
  args: {
    children: 'Components can go in here.',
  },
};

const FailingComponent = function () {
  throw 'Error!';
};

export const Failing: StoryObj<typeof ErrorBoundary> = {
  args: {
    children: (
      <div>
        <FailingComponent />
      </div>
    ),
  },
  parameters: {
    storyshots: { disable: true },
  },
};
