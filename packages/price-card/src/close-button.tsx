import CloseIcon from '@mui/icons-material/Close';
import { Button, SxProps } from '@mui/material';

const closeButtonStyle: SxProps = {
  minWidth: 0,
  padding: 1,
  paddingX: 0.75,
  '&:hover': {
    backgroundColor: 'transparent',
  },
  top: 6,
  right: 6,
  position: 'absolute',
};

function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <Button aria-label="Close" onClick={onClose} sx={closeButtonStyle} variant="text">
      <CloseIcon fontSize="small" />
    </Button>
  );
}

export default CloseButton;
