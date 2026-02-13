import { format } from 'date-fns';

const avaialbleDateFormats = {
  'Wed Sep 4': 'eee MMM d',
  '12:45(am/pm)': 'h:mmaaa',
  'Monday, September 4, 2019': 'eeee, MMMM d, yyyy',
};

type DateFormats = keyof typeof avaialbleDateFormats;

interface FormatDateParams {
  date: Date;
  dateFormat: DateFormats;
}

const formatDate = ({ date, dateFormat }: FormatDateParams) =>
  format(date, avaialbleDateFormats[dateFormat]);

export default formatDate;
