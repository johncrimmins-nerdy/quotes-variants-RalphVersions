'use client';

import { Button, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import { ThemeProvider } from '@nrdy-marketing-engine/theming';
import CheckList, { CheckListItem } from './check-list';
import Price from './components/price';
import Heading from './heading';
import { MembershipPlan } from './types';

const SelectButton = styled(Button)({
  width: '100%',
});

const PickerItemPaper = styled(Paper)(({ theme }) => ({
  borderRadius: 16,
  color: 'inherit',
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  maxWidth: 'calc(100vw - 2rem)',
  padding: 24,
  textAlign: 'left',
  textTransform: 'none',
  width: '288px',
}));

const simpleMarkDown = (content: string) => {
  // simple formatting (italics, bold, etc.) and paragraphs
  return content
    .split(/\n\n/)
    .map((paragraph, index) => (
      <p key={index}>
        {paragraph
          .replace(/(\*\*|__)(.*?)\1/g, '<strong>$2</strong>')
          .replace(/(\*|_)(.*?)\1/g, '<em>$2</em>')}
      </p>
    ));
};

function formatPrice({ price, currency }: { currency: string; price: string }) {
  const prefixes = { USD: '$', CAD: 'CA$ ', GBP: '£', EUR: '€' };
  // Added to check the currency prefix, in some cases the value from CMS is missing
  // and the value could be number from API
  price = price?.toString() ?? '';
  const prefixesValues = Object.values(prefixes);
  const hasPrefix = prefixesValues.reduce(
    (prev, current) => (prev ? prev : price.includes(current)),
    false
  );
  if (hasPrefix) price = price.replace(prefixes[currency], '');
  return `${prefixes[currency]}${price}`;
}

const formatDiscount = ({ discount }: { discount: string }) => {
  // Added to check the discount symbol, in some cases the value from CMS is missing
  // and the value could be number from API
  if (!discount) return '';
  return discount.includes('%') ? discount : `${discount}%`;
};

interface PriceCardCarouselItemProps extends MembershipPlan {
  buttonText?: string;
  href?: string;
  onSelect?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

function PriceCardCarouselItem({
  onSelect,
  buttonText = 'Select',
  href,
  heading,
  eyebrow,
  subheading,
  checkmarks,
  discount,
  priceBeforeDiscount,
  price,
  currency,
  period,
  recommended,
}: PriceCardCarouselItemProps) {
  return (
    <ThemeProvider>
      <PickerItemPaper elevation={0}>
        <Heading
          eyebrow={eyebrow}
          recommended={recommended}
          subtitle={subheading}
          title={heading}
        />

        {!!checkmarks?.length && (
          <CheckList>
            {checkmarks.map((checkmark, index) => (
              <CheckListItem key={index}>{simpleMarkDown(checkmark.content)}</CheckListItem>
            ))}
          </CheckList>
        )}
        <Price
          discount={formatDiscount({ discount })}
          period={period}
          price={formatPrice({ currency, price })}
          priceBeforeDiscount={formatPrice({ currency, price: priceBeforeDiscount })}
        />

        <SelectButton color="sapphire" href={href} onClick={onSelect} variant="contained">
          {buttonText}
        </SelectButton>
      </PickerItemPaper>
    </ThemeProvider>
  );
}

export default PriceCardCarouselItem;
