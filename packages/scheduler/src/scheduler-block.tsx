import { StructuredTextContent } from '@nrdy-marketing-engine/structured-text';
import { StructuredTextProps } from '@nrdy-marketing-engine/structured-text/@types/schema';
import SchedulerForm from './scheduler-form';

export interface SchedulerBlockProps {
  confirmationText: StructuredTextProps[];
  description: StructuredTextContent;
  heading: StructuredTextContent;
  scheduleType: 'consultation' | 'appointment';
}

export default function SchedulerBlock(props: SchedulerBlockProps) {
  return (
    <div className="container-xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
      <SchedulerForm {...props} />
    </div>
  );
}
