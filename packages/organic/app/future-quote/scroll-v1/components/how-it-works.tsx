'use client';

import { ClipboardCheck, Target, CalendarCheck, ArrowRight } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface HowItWorksProps {
  subject: SubjectConfig;
}

const steps = [
  {
    icon: ClipboardCheck,
    title: 'Free Diagnostic Assessment',
    description: 'We identify your child\'s exact strengths and gaps with a comprehensive evaluation — no guesswork.',
    color: 'from-[#7c3aed] to-[#a78bfa]',
    number: '01',
  },
  {
    icon: Target,
    title: 'Custom Learning Plan',
    description: 'Your matched tutor builds a personalized plan targeting the specific areas that will drive the biggest improvement.',
    color: 'from-[#10b981] to-[#059669]',
    number: '02',
  },
  {
    icon: CalendarCheck,
    title: 'Weekly Expert Sessions',
    description: 'Regular 1:1 sessions with your dedicated tutor, plus practice materials and progress tracking between sessions.',
    color: 'from-[#f59e0b] to-[#d97706]',
    number: '03',
  },
];

export default function HowItWorks({ subject }: HowItWorksProps) {
  return (
    <section className="bg-gradient-to-br from-[#0f2744] to-[#1e3a5f] px-5 py-16 md:px-[60px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 text-center">
          <p className="mb-3 text-[13px] font-bold uppercase tracking-[2px] text-[#10b981]">
            Simple 3-Step Process
          </p>
          <h2 className="mb-4 text-[2rem] font-extrabold text-white md:text-[2.5rem]">
            How It Works
          </h2>
          <p className="mx-auto max-w-[600px] text-[1.05rem] text-[#94a3b8]">
            Getting started with {subject.name} tutoring is easy. Here&apos;s what happens after you request your free quote.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="relative">
                <div className="group rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:-translate-y-[5px] hover:bg-white/10">
                  {/* Step Number */}
                  <div className="mb-4 text-[3rem] font-black leading-none text-white/10">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${step.color} text-white shadow-lg`}>
                    <Icon className="h-7 w-7" />
                  </div>

                  {/* Content */}
                  <h3 className="mb-3 text-xl font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="text-[0.95rem] leading-relaxed text-[#94a3b8]">
                    {step.description}
                  </p>
                </div>

                {/* Arrow connector */}
                {i < steps.length - 1 && (
                  <div className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 md:block">
                    <ArrowRight className="h-6 w-6 text-[#10b981]" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="#quote"
            className="inline-flex items-center gap-2 rounded-[10px] bg-gradient-to-br from-[#10b981] to-[#059669] px-8 py-4 text-lg font-bold text-white shadow-[0_6px_25px_rgba(16,185,129,0.35)] transition-all hover:-translate-y-[3px] hover:shadow-[0_10px_35px_rgba(16,185,129,0.45)]"
          >
            Start Your Free Assessment
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
