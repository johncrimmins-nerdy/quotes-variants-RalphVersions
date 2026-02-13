import '@testing-library/jest-dom';
import { fireEvent, render } from '@testing-library/react';
import GalleryReviewCard from './index';

const testString =
  "I feel like the student and I got off to a good start. We spent the hour working through afew of his Physics problems on energy, work, force, and power. He struggled a little bit with remembering which of the chapter's equations were best suited for each problem, but this will improve with time. I also tried to explain some of the principles behind theproblems, because students tend to better understand how to solve problems when they know why they are told to use such-and-such method in the first place. I am looking forward to working with him again next week.";

const testReviewer1 = {
  cardString: testString,
  name: 'John Doe',
  reviewerImage:
    'https://assets2.varsitytutors.com/vt-ecom/images/vt/small_group_class-1x.b43d6386.jpg',
  reviewerImageAlt: 'John Doe',
};

const testReviewCard1 = (
  <div style={{ backgroundColor: '#eee', padding: '10px', width: 'fit-content' }}>
    <GalleryReviewCard
      cardString={testReviewer1.cardString}
      name={testReviewer1.name}
      reviewerImage={testReviewer1.reviewerImage}
      reviewerImageAlt={testReviewer1.reviewerImageAlt}
    />
  </div>
);

describe('GalleryReviewCard Component', () => {
  it('should render the GalleryReviewCard component', async () => {
    const { getByText } = render(testReviewCard1);
    expect(getByText('John Doe')).toBeInTheDocument();
    expect(getByText(testString)).toBeInTheDocument();
  });

  it('expands and collapses the card', async () => {
    const { getByText } = render(testReviewCard1);
    expect(getByText('Read More')).toBeInTheDocument();

    fireEvent.click(getByText('Read More'));
    expect(getByText('Read Less')).toBeInTheDocument();

    fireEvent.click(getByText('Read Less'));
    expect(getByText('Read More')).toBeInTheDocument();
  });
});
