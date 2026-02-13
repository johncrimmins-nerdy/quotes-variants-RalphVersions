import ReviewCard from './review-card';
import { Meta, StoryObj } from '@storybook/react';

export default { component: ReviewCard, title: 'Cards/Review Card' } as Meta;

export const Default: StoryObj<typeof ReviewCard> = {
  args: {
    rating: 5,
    reviewContent:
      'My daughter is in 5th grade and she loved her tutor Ms. Jaime. She was enjoying doing her homework and her grades have improved.',
    reviewHeading: 'Thanks to Ms. Jaime',
    reviewerName: 'John Doe',
    verified: true,
  },
  argTypes: {
    rating: { type: 'number' },
    reviewContent: { type: 'string' },
    reviewHeading: { type: 'string' },
    reviewerName: { type: 'string' },
    verified: { type: 'boolean' },
  },
  parameters: {
    design: [
      {
        name: 'Review Card',
        type: 'figma',
        url: 'https://www.figma.com/file/rIJVYcGuCY3M483rImST4H/NME-Components?node-id=1%3A53',
      },
    ],
  },

  render: (args) => {
    return (
      <div className="bg-slate-400 p-2">
        <ReviewCard {...args} />
      </div>
    );
  },
};
