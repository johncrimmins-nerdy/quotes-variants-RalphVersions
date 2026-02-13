import type { Metadata } from 'next';
import subjects from '../components/subject-data';
import QuotesScrollV3Page from '../components/quotes-scroll-v3-page';

export const metadata: Metadata = {
  title: 'ACT Prep Tutoring | Get Your Free Quote | Varsity Tutors',
  description:
    'Get matched with an elite ACT specialist. 5+ avg composite improvement. Expert tutors for all 4 sections. Request your free quote today.',
};

export default function ACTQuotePage() {
  const subject = subjects.act;
  return <QuotesScrollV3Page subject={subject} />;
}
