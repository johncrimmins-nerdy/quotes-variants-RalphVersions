import { useEffect, useState } from 'react';

const tz = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

export const tzWithAtSymbol = () => (tz().includes('/') ? tz().replace('/', '@') : tz);

const tzAbr = () =>
  new Intl.DateTimeFormat('en-us', { timeZoneName: 'short' })
    .formatToParts(new Date())
    .find((part) => part.type == 'timeZoneName').value;

export const useTzLabel = () => {
  const [tzLabel, setTzLabel] = useState('');

  // This is to make sure the timezone value is the clients timezone
  useEffect(() => setTzLabel(tzAbr()), [tzLabel]);

  return tzLabel;
};
