'use client';

import { useState } from 'react';
import type { SubjectConfig } from './subject-data';
import { HelpCircle, ChevronDown } from 'lucide-react';

interface ValueFaqProps {
  subject: SubjectConfig;
}

export default function ValueFaq({ subject }: ValueFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-20 px-5 md:px-[60px]">
      <div className="max-w-[800px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-[1.8rem] md:text-[2.4rem] font-black text-[#0f2744] leading-tight mb-4">
            Common{' '}
            <span className="bg-gradient-to-r from-[#7c3aed] to-[#ec4899] bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-[#64748b] text-lg">
            Everything parents ask before getting started with {subject.name.toLowerCase()} tutoring.
          </p>
        </div>

        <div className="space-y-3">
          {subject.valueFaq.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden transition-shadow duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center gap-3 p-5 text-left"
                >
                  <HelpCircle className="h-5 w-5 flex-shrink-0 text-[#7c3aed]" />
                  <span className="flex-1 font-semibold text-[#0f2744] text-[15px]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#94a3b8] transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-[500px]' : 'max-h-0'
                  }`}
                >
                  <div className="px-5 pb-5 pl-[52px] text-[#64748b] text-sm leading-relaxed">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
