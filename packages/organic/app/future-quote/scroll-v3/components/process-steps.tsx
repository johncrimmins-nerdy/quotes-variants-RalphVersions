'use client';

import { ClipboardList, Users, Target, TrendingUp, ArrowRight } from 'lucide-react';
import type { SubjectConfig } from './subject-data';

interface ProcessStepsProps {
  subject: SubjectConfig;
}

const iconMap: Record<string, typeof ClipboardList> = {
  clipboard: ClipboardList,
  users: Users,
  target: Target,
  'trending-up': TrendingUp,
};

export default function ProcessSteps({ subject }: ProcessStepsProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0f2744] via-[#1e3a5f] to-[#0f2744] px-5 py-16 md:px-[60px] md:py-20">
      {/* Subtle grid overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1200px]">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-[2rem] font-black text-white md:text-[2.5rem]">
            How It{' '}
            <span className="bg-gradient-to-r from-[#10b981] to-[#34d399] bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          <p className="mx-auto max-w-[600px] text-[1.05rem] leading-relaxed text-[#94a3b8]">
            From diagnostic to dream results — our proven 4-step process has helped thousands of families
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {subject.processSteps.map((step, i) => {
            const Icon = iconMap[step.icon] || ClipboardList;
            return (
              <div key={i} className="group relative">
                {/* Connector arrow (between cards, desktop only) */}
                {i < subject.processSteps.length - 1 && (
                  <div className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 lg:block">
                    <ArrowRight className="h-5 w-5 text-[#10b981] opacity-60" />
                  </div>
                )}

                <div className="relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:border-[#10b981]/30 hover:bg-white/10">
                  {/* Step number overlay */}
                  <div className="pointer-events-none absolute right-4 top-4 text-[4rem] font-black leading-none text-white opacity-[0.04]">
                    {step.step}
                  </div>

                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#10b981] to-[#059669] shadow-[0_4px_20px_rgba(16,185,129,0.3)]">
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  <div className="mb-1 text-[10px] font-bold uppercase tracking-[1.5px] text-[#10b981]">
                    Step {step.step}
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#94a3b8]">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#quote"
            className="inline-flex items-center gap-2 rounded-[10px] bg-gradient-to-br from-[#10b981] to-[#059669] px-8 py-4 text-base font-bold text-white shadow-[0_6px_25px_rgba(16,185,129,0.35)] transition-all hover:-translate-y-[3px] hover:shadow-[0_10px_35px_rgba(16,185,129,0.45)]"
          >
            Start Your Free Assessment
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
