import CheckIcon from '@mui/icons-material/Check';
import { deepPurple } from '@mui/material/colors';
import { styled } from '@mui/material/styles';

const Check = styled(CheckIcon)({
  padding: '2px',
  borderRadius: '100%',
  backgroundColor: deepPurple[100],
  color: deepPurple[800],
  fontSize: '1rem',
  marginRight: '8px',
  marginTop: '2px',
});

function CheckListItem({ children }: { children: React.ReactNode }) {
  return (
    <CheckListItemLi>
      <Check />
      <div>{children}</div>
    </CheckListItemLi>
  );
}

const CheckListItemLi = styled('li')({
  display: 'flex',
  alignItems: 'start',
  paddingLeft: 0,
});

const CheckList = styled('ul')({
  paddingLeft: 0,
  marginBottom: 8,
  fontSize: '14px',
  lineHeight: 1.5,
  '& li': {
    marginBottom: 8,
  },
});

export default CheckList;
export { CheckListItem };
