import Star from '../svg/star.svg?svgr';
import GridLayout from './grid-layout';

function StarRating({ rating }) {
  const stars = [];

  {
    [...Array(5)].forEach((item, index) => {
      stars.push(
        <span key={index}>
          <Star className={index < rating ? 'fill-yellow-500' : 'fill-gray-300'} />
        </span>
      );
    });
  }

  return <div className="flex">{stars}</div>;
}

function Reviews({ reviewItems = [] }) {
  const reviews = reviewItems.map((item, index) => (
    <div className="col-span-4 md:col-span-8 xl:col-span-4" key={index}>
      <div className="mb-1">
        <StarRating rating={item.starRating} />
      </div>

      <div className="review__reviewer">
        <p className="text-lg mb-1">{item.reviewerName}</p>
        <p className="text-base mb-1 text-gray-500">{item.reviewerLocation}</p>
      </div>

      <p className="text-base">{item.content}</p>
    </div>
  ));

  return (
    <div className="reviews">
      <div className="text-xl mb-6 px-6">Parents &amp; students love Varsity Tutors.</div>
      <GridLayout>{reviews}</GridLayout>
    </div>
  );
}

export default Reviews;
