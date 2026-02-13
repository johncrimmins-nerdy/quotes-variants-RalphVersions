import { useState } from 'react';
import patchContactRequest from './patch-contact-request';
import formatDate from './format-date';
import { formatISO } from 'date-fns';

const today = new Date();

const useScheduleFormManager = ({ timeSlots, nspData }) => {
  const [selectedDate, setSelectedDate] = useState<string | undefined>(today.toDateString());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | undefined>(undefined);
  const [view, setView] = useState<'datepicker' | 'ToS' | 'confirmation'>('datepicker');

  const selectedTimeSlots = selectedDate && timeSlots[selectedDate];
  const fullFormatSelectedDate =
    selectedTimeSlot &&
    formatDate({ date: new Date(selectedTimeSlot), dateFormat: 'Monday, September 4, 2019' });
  const scheduleEventPayload = [
    {
      op: 'replace',
      path: 'contact_details/dialer_consent_accepted',
      // TosView handles it's on input validation
      // by the time it gets here it can only be true
      value: 'true',
    },
    {
      op: 'replace',
      path: 'callback_time',
      value: selectedTimeSlot ? formatISO(new Date(selectedTimeSlot)) : '',
    },
    {
      op: 'replace',
      path: 'contact_details/phone',
      value: nspData.phone_number,
    },
  ];

  const dateButtonVariant = (date: string) => (selectedDate === date ? 'primary' : 'secondary');

  const dateLabel = (dateToCheck: string) => {
    const date = new Date(dateToCheck);

    if (date.toDateString() === today.toDateString()) return 'Today';

    return formatDate({ date, dateFormat: 'Wed Sep 4' });
  };

  const onBack = () => setView('datepicker');
  const onConfirmClick = () => setView('ToS');

  const onDateSelect = (event: React.MouseEvent<HTMLButtonElement>) => {
    const date = event.currentTarget.dataset.value;

    if (selectedDate === date) return;

    setSelectedDate(date);
    setSelectedTimeSlot(undefined);
  };

  const onScheduleEvent = () => {
    patchContactRequest({
      body: scheduleEventPayload,
      correlationId: nspData.correlation_id,
      phoneNumber: nspData.phone_number,
    }).then(() => setView('confirmation'));
  };

  const onTimeSlotSelect = (event: React.MouseEvent<HTMLButtonElement>) => {
    const timeSlot = event.currentTarget.dataset.value;
    setSelectedTimeSlot(timeSlot);
  };

  const showConfirmButton = (timeSlot: string) => selectedTimeSlot === timeSlot;

  const timeSlotButtonVariant = (timeSlot: string) =>
    selectedTimeSlot === timeSlot ? 'secondary' : 'secondary';

  const timeStampOfDate = (date: string) =>
    formatDate({ date: new Date(date), dateFormat: '12:45(am/pm)' });

  const timeStampOfSelectedDate =
    selectedDate && selectedTimeSlot && timeStampOfDate(selectedTimeSlot);

  return {
    dateButtonVariant,
    dateLabel,
    fullFormatSelectedDate,
    onBack,
    onConfirmClick,
    onDateSelect,
    onScheduleEvent,
    onTimeSlotSelect,
    selectedTimeSlots,
    showConfirmButton,
    timeSlotButtonVariant,
    timeStampOfDate,
    timeStampOfSelectedDate,
    view,
  };
};

export default useScheduleFormManager;
