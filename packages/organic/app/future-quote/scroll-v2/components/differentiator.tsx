'use client';

import type { SubjectConfig } from './subject-data';
import { Users, Target, Brain } from 'lucide-react';

interface DifferentiatorProps {
  subject: SubjectConfig;
}

const pillarIcons = [Users, Target, Brain];

export default function Differentiator({ subject }: DifferentiatorProps) {
  return (
    <section className="py-16 md:py-20 px-5 md:px-[60px]">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Content Side */}
          <div>
            <h2 className="text-[1.8rem] md:text-[2.4rem] font-black text-[#0f2744] leading-tight mb-4">
              What Actually{' '}
              <span className="bg-gradient-to-r from-[#7c3aed] to-[#ec4899] bg-clip-text text-transparent">
                Moves the Score
              </span>
            </h2>
            <p className="text-[#64748b] text-lg mb-8 leading-relaxed">
              Most {subject.name.toLowerCase()} prep fails because it treats every student the same. Our approach is different — built on three pillars that drive real results.
            </p>
            <div className="space-y-6">
              {subject.differentiator.pillars.map((pillar, i) => {
                const Icon = pillarIcons[i];
                return (
                  <div
                    key={i}
                    className="flex gap-4 p-5 rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:-translate-y-[2px]"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#ec4899] flex items-center justify-center">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-[#0f2744] font-bold text-lg mb-1">{pillar.title}</h3>
                      <p className="text-[#64748b] text-sm leading-relaxed">{pillar.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stats Card Side */}
          <div className="bg-gradient-to-br from-[#0f2744] to-[#1e3a5f] rounded-3xl p-8 md:p-10 text-white">
            <h3 className="text-xl font-bold mb-8 text-center">Our Results Speak for Themselves</h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-[2.5rem] font-black bg-gradient-to-r from-[#10b981] to-[#34d399] bg-clip-text text-transparent leading-none">
                  {subject.stats.improvement}
                </div>
                <div className="text-sm text-[#94a3b8] mt-2">{subject.stats.improvementLabel}</div>
              </div>
              <div className="text-center">
                <div className="text-[2.5rem] font-black bg-gradient-to-r from-[#10b981] to-[#34d399] bg-clip-text text-transparent leading-none">
                  {subject.stats.families}
                </div>
                <div className="text-sm text-[#94a3b8] mt-2">{subject.stats.familiesLabel}</div>
              </div>
              <div className="text-center">
                <div className="text-[2.5rem] font-black bg-gradient-to-r from-[#10b981] to-[#34d399] bg-clip-text text-transparent leading-none">
                  {subject.stats.qualification}
                </div>
                <div className="text-sm text-[#94a3b8] mt-2">{subject.stats.qualificationLabel}</div>
              </div>
              <div className="text-center">
                <div className="text-[2.5rem] font-black bg-gradient-to-r from-[#10b981] to-[#34d399] bg-clip-text text-transparent leading-none">
                  {subject.stats.extra}
                </div>
                <div className="text-sm text-[#94a3b8] mt-2">{subject.stats.extraLabel}</div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10 text-center">
              <p className="text-[#94a3b8] text-sm">
                Based on data from {subject.stats.families} families served
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
