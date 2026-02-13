import { Meta } from '@storybook/react';
import GalleryReviewCard from '.';

export default { title: 'Gallery Review Card', component: GalleryReviewCard } as Meta;

const testReviewer1 = {
  cardString:
    "I feel like the student and I got off to a good start. We spent the hour working through afew of his Physics problems on energy, work, force, and power. He struggled a little bit with remembering which of the chapter's equations were best suited for each problem, but this will improve with time. I also tried to explain some of the principles behind theproblems, because students tend to better understand how to solve problems when they know why they are told to use such-and-such method in the first place. I am looking forward to working with him again next week.",
  name: 'John Doe',
  reviewerImage:
    'https://assets2.varsitytutors.com/vt-ecom/images/vt/small_group_class-1x.b43d6386.jpg',
  reviewerImageAlt: 'John Doe',
};

const testReviewer2 = {
  cardString: 'short string test',
  name: 'John Doe',
  reviewerImage:
    'https://assets2.varsitytutors.com/vt-ecom/images/vt/small_group_class-1x.b43d6386.jpg',
  reviewerImageAlt: 'John Doe',
};

const testReviewCard1 = (
  <div style={{ padding: '10px', backgroundColor: '#eee', width: 'fit-content' }}>
    <GalleryReviewCard
      cardString={testReviewer1.cardString}
      name={testReviewer1.name}
      reviewerImage={testReviewer1.reviewerImage}
      reviewerImageAlt={testReviewer1.reviewerImageAlt}
    />
  </div>
);

export const Default = () => testReviewCard1;

const testReviewCard2 = (
  <div style={{ padding: '10px', backgroundColor: '#eee', width: 'fit-content' }}>
    <GalleryReviewCard
      cardString={testReviewer2.cardString}
      name={testReviewer2.name}
      reviewerImage={testReviewer2.reviewerImage}
      reviewerImageAlt={testReviewer2.reviewerImageAlt}
    />
  </div>
);

export const ShorterString = () => testReviewCard2;
