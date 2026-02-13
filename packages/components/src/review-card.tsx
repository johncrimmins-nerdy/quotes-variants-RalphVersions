import type { ThemeProps } from '@nrdy-marketing-engine/theming/@types/theme-props';
import Theme from '@nrdy-marketing-engine/theming/src/theme';
import { twMerge } from 'tailwind-merge';
import CertifiedRibbon from '../../components/svg/certified-ribbon-black.svg?svgr';
import Star from '../../components/svg/trust-pilot-star.svg?svgr';

export interface ReviewCardProps {
  _modelApiKey?: 'review_card';
  className?: string;
  rating: number;
  reviewContent: string;
  reviewHeading: string;
  reviewerName: string;
  verified: boolean;
}

const StarRating = ({ rating = 5 }: { rating?: number }) => (
  <div className="flex w-[128px] space-x-0.5 flex-row">
    {[...Array(rating)].map((_, index) => (
      <Star aria-label="star" key={index} />
    ))}
  </div>
);

const theme: ThemeProps = {
  backgroundColor: '#fff',
  textColor: '#000',
};

function ReviewCard({
  className,
  rating,
  reviewContent,
  reviewerName,
  reviewHeading,
  verified,
}: ReviewCardProps) {
  return (
    <div className="w-[328px]">
      <Theme
        className={twMerge('flex flex-1 flex-col shadow-lg p-6 rounded-2xl', className)}
        theme={theme}
      >
        <div className="flex space-x-2 flex-row">
          <StarRating rating={rating} />
          {verified && (
            <div className="flex items-center ">
              <div className="mr-2">
                <CertifiedRibbon aria-label="Certified" />
              </div>
              <div className="text-sm">Verified</div>
            </div>
          )}
        </div>

        <div className="mb-4 mt-7 text-xl/8 font-bold">{reviewHeading}</div>
        <div className="text-sm">{reviewContent}</div>

        <div className="mt-5 text-sm/8 font-semibold">{reviewerName}</div>
      </Theme>
    </div>
  );
}

export default ReviewCard;
