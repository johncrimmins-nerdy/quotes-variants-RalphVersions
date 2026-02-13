import Typography from '@blueshift-ui/theme/src/components/typography';
import tokens from '@blueshift-ui/tokens/dist/nova-aurora';
import { styled } from '@mui/material/styles';

const HeadingContainer = styled('div')({
  maxWidth: 238,
  color: tokens.sys.color.text.primary,
});

const RecommendedBanner = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.amethyst.main,
  width: 'max-content',
  marginBottom: 16,
  padding: 8,
  paddingLeft: 16,
  paddingRight: 16,
  borderRadius: 8,
}));

interface HeadingProps {
  eyebrow?: string;
  recommended: boolean;
  subtitle?: string;
  title: string;
}

function Heading({ eyebrow, title, subtitle, recommended }: HeadingProps) {
  return (
    <HeadingContainer>
      {eyebrow && !recommended && (
        <Typography fontSize={12} variant="body1">
          {eyebrow}
        </Typography>
      )}
      {recommended && (
        <RecommendedBanner>
          <Typography color="white" fontSize={14} textAlign="center" variant="body1">
            Recommended for you
          </Typography>
        </RecommendedBanner>
      )}
      <Typography fontSize={32} variant="h3">
        {title}
      </Typography>
      {subtitle && <Typography variant="body1">{subtitle}</Typography>}
    </HeadingContainer>
  );
}
export default Heading;
