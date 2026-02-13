'use client';

import type { SubjectConfig } from './subject-data';

interface StatsBarProps {
  subject: SubjectConfig;
}

export default function StatsBar({ subject }: StatsBarProps) {
  const stats = [
    { number: subject.stats.improvement, label: subject.stats.improvementLabel },
    { number: subject.stats.families, label: subject.stats.familiesLabel },
    { number: subject.stats.qualification, label: subject.stats.qualificationLabel },
    { number: subject.stats.extra, label: subject.stats.extraLabel },
  ];

  return (
    <section className="bg-[#f8fafc] py-10 px-5 md:px-[60px]">
      <div className="flex justify-center gap-8 md:gap-[60px] flex-wrap max-w-[1000px] mx-auto">
        {stats.map((stat, i) => (
          <div key={i} className="text-center">
            <div className="text-[2.2rem] md:text-[2.8rem] font-black leading-none bg-gradient-to-r from-[#7c3aed] to-[#ec4899] bg-clip-text text-transparent">
              {stat.number}
            </div>
            <div className="text-sm text-[#64748b] mt-2 font-medium">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
