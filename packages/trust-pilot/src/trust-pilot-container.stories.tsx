import { Meta, StoryObj } from '@storybook/react';
import { TrustPilotVariant } from '../@types/schema';
import TrustPilotContainer from './trust-pilot-container';

export default {
  component: TrustPilotContainer,
  title: 'Containers/Trust Pilot Container',
} as Meta;

export const Default: StoryObj<typeof TrustPilotContainer> = {
  args: {
    variant: TrustPilotVariant.Summary,
  },
};

export const Grid = {
  ...Default,
  args: {
    variant: TrustPilotVariant.Grid,
  },
};

export const Review = {
  ...Default,
  args: {
    variant: TrustPilotVariant.Reviews,
  },
};
