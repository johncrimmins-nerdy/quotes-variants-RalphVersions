import { useEffect, useMemo, useState } from 'react';
import { TodoTimeSlot } from '../@types/schema';
import fetchTodosTimeslots from './fetch-todos-timeslots';

const useTimeSlots = () => {
  const [timeSlots, setTimeSlots] = useState<TodoTimeSlot[]>([]);

  useEffect(() => {
    fetchTodosTimeslots().then((data) => {
      setTimeSlots(data);
    });
  }, []);

  const timeSlotsByDate = useMemo(() => {
    const timeSlotsByDate = {};

    timeSlots?.forEach((timeSlot) => {
      const { timeslot: value } = timeSlot;

      const dateKey = new Date(value).toDateString();

      if (!timeSlotsByDate[dateKey]) timeSlotsByDate[dateKey] = [];

      !timeSlotsByDate[dateKey].push(value);
    });

    return timeSlotsByDate;
  }, [timeSlots]);

  const availableDates = useMemo(() => {
    let today;
    const timeSlotDateKeys = Object.keys(timeSlotsByDate);
    const dateKeysLength = timeSlotDateKeys.length;
    const filteredTimeSlotsByDate = timeSlotDateKeys.filter((date) => {
      const dateStr = new Date(date).toDateString();
      const todayStr = new Date().toDateString();

      if (dateStr === todayStr) today = date;

      return dateStr !== todayStr;
    });

    return filteredTimeSlotsByDate.length === dateKeysLength
      ? filteredTimeSlotsByDate
      : [today, ...filteredTimeSlotsByDate];
  }, [timeSlotsByDate]);

  return { availableDates, timeSlotsByDate };
};

export default useTimeSlots;
