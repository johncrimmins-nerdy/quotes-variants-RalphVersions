'use client';

import { ShieldCheck, Check } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface GuaranteeBadgesProps {
  subject: SubjectConfig;
}

export default function GuaranteeBadges({ subject }: GuaranteeBadgesProps) {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-2 md:px-8">
      <div className="rounded-xl border-2 border-[#10b981] bg-gradient-to-br from-[#f0fdf4] to-[#dcfce7] px-4 py-3 md:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:gap-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 flex-shrink-0 text-[#10b981]" />
            <span className="text-sm font-bold text-[#1e3a5f]">Double Guarantee</span>
          </div>
          <div className="flex flex-1 flex-col gap-2 md:flex-row md:gap-6">
            {subject.guaranteeBadges.map((badge, i) => (
              <div key={i} className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#10b981]" />
                <p className="text-xs leading-relaxed text-[#374151]">
                  <strong className="text-[#1e3a5f]">{badge.title}:</strong>{' '}
                  {badge.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
