import { Box, SwipeableDrawer, SxProps } from '@mui/material';
import { styled } from '@mui/material/styles';
import dynamic from 'next/dynamic';
import CloseButton from './close-button';

const Carousel = dynamic(() => import('@nrdy-marketing-engine/card-view/src/components/carousel'));

interface PriceCardDrawerProps {
  children: React.ReactNode[];
  onClose: () => void;
  onOpen: () => void;
  open: boolean;
  title?: string;
}

const PickerHeader = styled('div')({
  fontSize: 32,
  fontWeight: 700,
});

const drawerPaperStyle: SxProps = {
  borderTopLeftRadius: 12,
  borderTopRightRadius: 12,
  paddingTop: 2,
  paddingBottom: 2,
};

const drawerPaperProps = { sx: drawerPaperStyle };

const drawerBoxStyle: SxProps = {
  width: '100%',
  marginBottom: 1,
};

/**
 * A component that renders a price card with the ability to change it.
 **/
function PriceCardDrawer({
  children,
  open,
  onClose,
  onOpen,
  title = 'Memberships',
}: PriceCardDrawerProps) {
  return (
    <SwipeableDrawer
      anchor="bottom"
      disableDiscovery
      disableSwipeToOpen
      onClose={onClose}
      onOpen={onOpen}
      open={open}
      PaperProps={drawerPaperProps}
    >
      <Box className="container-lg" sx={drawerBoxStyle}>
        <PickerHeader>{title}</PickerHeader>
        <CloseButton onClose={onClose} />
      </Box>

      <Carousel pagination spaceBetween={24}>
        {children}
      </Carousel>
    </SwipeableDrawer>
  );
}

export default PriceCardDrawer;
