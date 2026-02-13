import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesScrollV2Page from '../components/quotes-scroll-v2-page';

export const metadata: Metadata = {
  title: 'ACT Prep Tutoring | Expert Platform | Varsity Tutors',
  description:
    'Get matched with an elite ACT specialist and our tracking platform. 5+ avg point improvement. See how we compare. Get your free quote today.',
};

export default function ACTQuotePage() {
  const subject = subjects.act;
  return <QuotesScrollV2Page subject={subject} />;
}
