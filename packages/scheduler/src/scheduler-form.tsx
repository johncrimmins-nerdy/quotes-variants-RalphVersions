'use client';

import { Button } from '@nrdy-marketing-engine/button';
import { useNspContext } from '@nrdy-marketing-engine/nsp/src/nsp-context';
import {
  StructuredText,
  StructuredTextContent as StructuredTextContentType,
} from '@nrdy-marketing-engine/structured-text';
import { StructuredTextProps } from '@nrdy-marketing-engine/structured-text/@types/schema';
import StructuredTextContent from '@nrdy-marketing-engine/structured-text/src/structured-text';
import clsx from 'clsx';
import { useEffect, useRef, useState } from 'react';
import BackArrow from '../../components/svg/back-arrow.svg?svgr';
import Calendar from '../../components/svg/calendar.svg?svgr';
import { useTzLabel } from './timezones';
import useSchedulerFormManager from './use-scheduler-form-manager';
import useTimeSlots from './use-timeslots';

const useCenterScrollOnShow = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef?.current) return;

    containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [containerRef]);

  return containerRef;
};

interface ScheduleFormProps {
  className?: string;
  confirmationText: StructuredTextProps[];
  description: StructuredTextContentType;
  heading: StructuredTextContentType;
}

const DatePickerView = ({
  dateButtonVariant,
  dateLabel,
  dates,
  onConfirmClick,
  onDateSelect,
  onTimeSlotSelect,
  selectedTimeSlots,
  showConfirmButton,
  timeSlotButtonVariant,
  timeStampOfDate,
  heading,
  description,
}) => {
  const tzLabel = useTzLabel();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-10 w-full">
      <div className="max-w-xs col-span-3 mr-4 pb-10 lg:pb-0">
        <StructuredTextContent className="mb-3" content={heading} />
        <StructuredTextContent content={description} />
      </div>
      <div className="flex flex-col lg:max-w-[280px] w-full mr-12 col-span-3 pb-10 lg:pb-0">
        <span className="text-xl mb-6">Date:</span>
        {dates?.map((date) => (
          <Button
            className="mb-2"
            data-value={date}
            key={date}
            onClick={onDateSelect}
            variant={dateButtonVariant(date)}
          >
            {dateLabel(date)}
          </Button>
        ))}
      </div>
      <div className="flex flex-col lg:max-w-[280px] w-full col-span-3">
        <span className="text-xl mb-6">Time ({tzLabel})</span>
        <div className="flex flex-col max-h-96 overflow-scroll overflow-x-hidden">
          {selectedTimeSlots?.map((timeSlot) => (
            <div className="flex w-full mb-2 text-sm" key={timeSlot}>
              <Button
                className="mr-2 flex-1 h-11"
                data-value={timeSlot}
                key={timeSlot}
                onClick={onTimeSlotSelect}
                variant={timeSlotButtonVariant(timeSlot)}
              >
                {timeStampOfDate(timeSlot)}
              </Button>
              {showConfirmButton(timeSlot) && (
                <Button className="h-11" onClick={onConfirmClick} variant="secondary">
                  Confirm
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface CallDetailsProps {
  confirmation?: boolean;
  date: string;
  onBack?: () => void;
  timeSlot: string;
}

const CallDetails = ({ onBack, timeSlot, date, confirmation }: CallDetailsProps) => {
  const tzLabel = useTzLabel();

  return (
    <div className="flex flex-col min-w-[240px] max-w-xs col-span-4 w-full, pb-10 lg:pb-0">
      <div className="flex">
        {onBack && <BackArrow className="cursor-pointer mt-1 mr-6" onClick={onBack} />}
        <span className={clsx('text-2xl mb-6', confirmation ? 'lg:ml-12' : '')}>
          {confirmation ? 'Call Scheduled!' : 'Call Details'}
        </span>
      </div>
      <div className="flex lg:ml-12">
        <Calendar className="mr-3" />
        <div className="flex flex-col">
          <span>
            {timeSlot.toLowerCase()} ({tzLabel})
          </span>
          <span>{date}</span>
        </div>
      </div>
    </div>
  );
};

interface ToSInterface extends CallDetailsProps {
  onScheduleEvent: () => void;
}

const ToSView = ({ onScheduleEvent, ...rest }: ToSInterface) => {
  const containerRef = useCenterScrollOnShow();
  const [inputChecked, setInputChecked] = useState(false);
  const [inputCheckedError, setInputCheckedError] = useState(false);

  const onInputChange = (event) => {
    setInputChecked(event.target.checked);
    setInputCheckedError(!event.target.checked);
  };
  const onSchedule = () => {
    setInputCheckedError(!inputChecked);

    if (!inputChecked) return;

    onScheduleEvent();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-10 w-full" ref={containerRef}>
      <CallDetails {...rest} />
      <div className="flex flex-col md:max-w-[280px] w-full lg:ml-12 col-span-6">
        <span
          className={clsx('text-base flex items-center', inputCheckedError && 'text-red-600')}
          data-testid="tos-checkbox"
        >
          <input className="mr-2 h-4 w-4" onChange={onInputChange} type="checkbox" />
          <span className="pr-1">I agree to the </span>
          <a className="underline" href="/terms-of-use" target="_blank">
            Terms of Use
          </a>
        </span>
        <Button className="mt-6" onClick={onSchedule} variant="primary">
          Schedule Event
        </Button>
      </div>
    </div>
  );
};

const ConfirmationView = ({
  confirmationText,
  ...rest
}: CallDetailsProps & Partial<ScheduleFormProps>) => {
  const containerRef = useCenterScrollOnShow();

  if (!confirmationText) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-10 w-full" ref={containerRef}>
      <CallDetails {...rest} />
      <div className="flex flex-col lg:max-w-[300px] w-full lg:ml-12 col-span-6">
        <StructuredText {...confirmationText[0]} />
      </div>
    </div>
  );
};

export default function SchedulerForm({
  className,
  heading,
  description,
  confirmationText,
}: ScheduleFormProps) {
  const { availableDates: dates, timeSlotsByDate: timeSlots } = useTimeSlots();
  const { nspData } = useNspContext();
  const { view, onBack, onScheduleEvent, ...rest } = useSchedulerFormManager({
    timeSlots,
    nspData,
  });

  return (
    <div className={clsx('flex', className)}>
      {view === 'datepicker' && (
        <DatePickerView dates={dates} description={description} heading={heading} {...rest} />
      )}
      {view === 'ToS' && (
        <ToSView
          date={rest.fullFormatSelectedDate}
          onBack={onBack}
          onScheduleEvent={onScheduleEvent}
          timeSlot={rest.timeStampOfSelectedDate}
        />
      )}
      {view === 'confirmation' && (
        <ConfirmationView
          confirmation
          confirmationText={confirmationText}
          date={rest.fullFormatSelectedDate}
          timeSlot={rest.timeStampOfSelectedDate}
        />
      )}
    </div>
  );
}
