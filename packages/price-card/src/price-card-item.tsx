import Button from '@blueshift-ui/core/dist/components/button';
import { Paper, SxProps } from '@mui/material';
import { grey } from '@mui/material/colors';
import { ReactNode } from 'react';
import ArrowRightIcon from './arrow-right.svg?svgr';

interface PriceCardItemProps {
  /** Whether to show an arrow. */
  arrow?: boolean;
  /** The click event handler */
  onClick?: () => void;
  sx?: SxProps;
}

interface ButtonOrPaperProps {
  children: ReactNode;
  onClick: () => void;
  sx: SxProps;
}

function ButtonOrPaper({ onClick, sx, children }: ButtonOrPaperProps) {
  return onClick ? (
    <Button className="price-card-item" onClick={onClick} sx={sx} variant="outlined">
      {children}
    </Button>
  ) : (
    <Paper className="price-card-item" elevation={0} sx={sx}>
      {children}
    </Paper>
  );
}

/**
 * A component that renders a simple price card item.
 **/
function PriceCardItem({ arrow, onClick, sx = {} }: PriceCardItemProps) {
  return (
    <ButtonOrPaper
      onClick={onClick}
      sx={{
        display: 'block',
        textAlign: 'left',
        color: 'inherit',
        textTransform: 'none',
        padding: 2,
        background: 'white',
        borderRadius: 1,
        borderColor: onClick && grey[400],
        width: '100%',
        paddingRight: arrow ? 3 : undefined,
        ...sx,
      }}
    >
      {arrow && (
        <ArrowRightIcon
          style={{
            position: 'absolute',
            top: '50%',
            right: '.75rem',
            transform: 'translateY(-50%)',
          }}
        />
      )}
      <div className="mb-2">
        <span className="text-xl font-bold">$349.00</span>
        <span className="text-sm ml-1">/month</span>
      </div>
      <p>Learning membership with 4 private 1:1 lessons or tutoring sessions per month</p>
      <ul className="list-disc mt-2 pl-6 space-y-1 text-sm">
        <li>Unlimited access to our classes for your whole family</li>
        <li>
          <strong>Four</strong> private lessons a month
        </li>
        <li>Unlimited small group classes</li>
        <li>StarCourses</li>
        <li>Access to XXX self study resources</li>
      </ul>
    </ButtonOrPaper>
  );
}

export default PriceCardItem;
