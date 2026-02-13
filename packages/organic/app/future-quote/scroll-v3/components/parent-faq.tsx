'use client';

import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface ParentFaqProps {
  subject: SubjectConfig;
}

export default function ParentFaq({ subject }: ParentFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="px-5 py-16 md:px-[60px] md:py-20">
      <div className="mx-auto max-w-[800px]">
        <div className="mb-10 text-center">
          <h2 className="mb-3 text-[2rem] font-black text-[#0f2744] md:text-[2.5rem]">
            Questions Parents{' '}
            <span className="bg-gradient-to-br from-[#7c3aed] to-[#ec4899] bg-clip-text text-transparent">
              Ask Most
            </span>
          </h2>
          <p className="text-[1.05rem] text-[#64748b]">
            Straight answers to the concerns we hear from parents every day
          </p>
        </div>

        <div className="space-y-3">
          {subject.parentFaq.map((item, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center gap-4 px-6 py-5 text-left transition-colors hover:bg-[#f8fafc]"
              >
                <HelpCircle className="h-5 w-5 flex-shrink-0 text-[#7c3aed]" />
                <span className="flex-1 text-[1rem] font-semibold text-[#0f2744]">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 flex-shrink-0 text-[#64748b] transition-transform duration-300 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? 'max-h-[500px] pb-5' : 'max-h-0'
                }`}
              >
                <div className="border-t border-[#f1f5f9] px-6 pt-4 text-[0.95rem] leading-relaxed text-[#475569]">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
