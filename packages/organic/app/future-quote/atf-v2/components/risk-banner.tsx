'use client';

import { ShieldCheck, Check } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface RiskBannerProps {
  subject: SubjectConfig;
}

export default function RiskBanner({ subject }: RiskBannerProps) {
  return (
    <section className="bg-gradient-to-r from-[#fef3c7] via-[#fef9c3] to-[#fef3c7] border-y border-[#f59e0b]/20">
      <div className="mx-auto flex max-w-[1200px] items-center gap-3 px-4 py-2.5 md:gap-4 md:px-8">
        <ShieldCheck className="h-5 w-5 flex-shrink-0 text-[#d97706] md:h-6 md:w-6" />
        <div className="flex-1">
          <div className="text-xs font-bold text-[#92400e] md:text-sm">
            {subject.riskBanner.headline}
          </div>
          <div className="mt-0.5 flex flex-wrap gap-x-4 gap-y-0.5">
            {subject.riskBanner.points.map((point, i) => (
              <span
                key={i}
                className="flex items-center gap-1 text-[10px] text-[#92400e]/80 md:text-xs"
              >
                <Check className="h-3 w-3 flex-shrink-0 text-[#d97706]" />
                {point}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
