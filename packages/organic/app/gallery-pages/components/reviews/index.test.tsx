import { render, screen } from '@testing-library/react';
import Reviews from '.';
import { SessionReviewData } from '../../helpers/fetch-page-data/fetch-session-reviews';

jest.mock('@blueshift-ui/data-display/dist/components/avatar', () => 'vt-avatar');

describe('<Reviews />', () => {
  it('renders reviews', () => {
    const reviewData: SessionReviewData[] = [
      {
        session_review: 'This is a review',
        star_rating: 1,
        tutor_first_name: 'John',
        tutor_image_url: 'https://www.example.com/tutor/150',
      },
    ];
    render(<Reviews sessionReviews={reviewData} subject="Calculus" />);
    expect(screen.getByText('Recent Calculus Tutoring Session Notes')).toBeInTheDocument();
  });

  it('does not render reviews if there are no reviews', () => {
    render(<Reviews sessionReviews={[]} subject="Calculus" />);
    expect(screen.queryByText('Recent Calculus Tutoring Session Notes')).not.toBeInTheDocument();
  });

  it('renders a maximum of 6 cards', () => {
    const reviewData: SessionReviewData[] = Array.from({ length: 10 }, (_, i) => ({
      session_review: 'This is a review',
      star_rating: 1,
      tutor_first_name: 'John',
      tutor_image_url: 'https://www.example.com/tutor/150',
    }));

    render(<Reviews sessionReviews={reviewData} subject="Calculus" />);
    expect(screen.getAllByText('This is a review').length).toEqual(6);
  });
});
