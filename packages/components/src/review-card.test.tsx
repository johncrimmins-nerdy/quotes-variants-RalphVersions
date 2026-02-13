import { getAllByLabelText, getByText, render } from '@testing-library/react';
import ReviewCard from './review-card';

describe('ReviewCard', () => {
  it('renders a review card', async () => {
    const { container } = render(
      <ReviewCard
        rating={4}
        reviewContent="My daughter is in 5th grade and she loved her tutor Ms. Jaime. She was enjoying doing her homework"
        reviewerName="John Doe"
        reviewHeading="Thanks to Ms. Jaime"
        verified={true}
      />
    );

    expect(container).toMatchSnapshot();
    expect(getByText(container, 'Thanks to Ms. Jaime')).toBeTruthy();
    expect(
      getByText(
        container,
        'My daughter is in 5th grade and she loved her tutor Ms. Jaime. She was enjoying doing her homework'
      )
    ).toBeTruthy();
    expect(getByText(container, 'John Doe')).toBeTruthy();
    expect(getByText(container, 'Verified')).toBeTruthy();
    expect(getAllByLabelText(container, 'star').length).toEqual(4);
  });
});
