'use client';

import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface FaqAccordionProps {
  subject: SubjectConfig;
}

export default function FaqAccordion({ subject }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#f8fafc] px-5 py-16 md:px-[60px]">
      <div className="mx-auto max-w-[800px]">
        <div className="mb-12 text-center">
          <p className="mb-3 text-[13px] font-bold uppercase tracking-[2px] text-[#7c3aed]">
            Common Questions
          </p>
          <h2 className="mb-4 text-[2rem] font-extrabold text-[#0f2744] md:text-[2.5rem]">
            Everything You Need to Know
          </h2>
          <p className="text-[1.05rem] text-[#64748b]">
            Answers to the most common questions about {subject.name} tutoring.
          </p>
        </div>

        <div className="space-y-3">
          {subject.faq.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center gap-4 px-6 py-5 text-left transition-colors hover:bg-[#f8fafc]"
                >
                  <HelpCircle className="h-5 w-5 flex-shrink-0 text-[#7c3aed]" />
                  <span className="flex-1 text-[1rem] font-semibold text-[#0f2744]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 flex-shrink-0 text-[#64748b] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-200 ${
                    isOpen ? 'max-h-[500px]' : 'max-h-0'
                  }`}
                >
                  <div className="border-t border-[#e2e8f0] px-6 py-5 pl-[54px]">
                    <p className="text-[0.95rem] leading-relaxed text-[#64748b]">
                      {item.answer}
                    </p>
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
