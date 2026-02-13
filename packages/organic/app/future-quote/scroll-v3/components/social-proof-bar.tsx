'use client';

import { CheckCircle } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface SocialProofBarProps {
  subject: SubjectConfig;
}

export default function SocialProofBar({ subject }: SocialProofBarProps) {
  return (
    <section className="border-y border-[#e5e7eb] bg-white px-5 py-6 md:px-[60px]">
      <div className="flex flex-col items-center justify-center gap-3 md:flex-row md:gap-8">
        {subject.socialProofItems.map((item, i) => (
          <div key={i} className="flex items-center gap-[10px]">
            <CheckCircle className="h-[22px] w-[22px] flex-shrink-0 text-[#10b981]" />
            <span className="text-[15px] font-semibold text-[#1e3a5f]">{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
